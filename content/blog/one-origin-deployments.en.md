---
title: One Origin, One Image, Three Environments
date: 2026-06-14
excerpt: Serving the front end and the API from the same origin removed a whole category of bugs. Keeping every environment-specific value out of the bundle removed the rest.
tags: [docker, caddy, devops]
locale: en
---

For a long time our front end ran on one port and the API on another, with a dev-server proxy stitching them together. Everything worked in development. In production the two were separate deployments behind separate rules, and the differences between them were where the bugs lived.

Cookies, mostly. Always cookies.

## The change

One container. FrankenPHP, which is Caddy and PHP in the same process, serves the API and the static front-end build from the same origin:

```
https://app.example.com/        → dist/index.html
https://app.example.com/api/*   → PHP
```

No CORS. No preflight. No `SameSite=None` to negotiate, because nothing is cross-site any more. A session cookie set by the API is a cookie the page already has.

That last point cost us a day before the change. A `Set-Cookie` carrying `SameSite=None` without `Secure` is dropped by the browser without a word, *the deletion included*. That is how logout stopped working while login kept working. The setting and the clearing lived in two configuration files that had drifted apart. A single origin makes the question disappear.

## Nothing environment-specific in the bundle

The second half is a rule we hold to: **one image serves development, staging and production.** If the bundle contains an API URL, it does not.

What differs is read at start-up from a file the web server writes:

```js
// /config.js, written by the container at boot
window.__RUNTIME_CONFIG__ = {
	apiUrl: "https://app.example.com/api",
	sentryDsn: "https://…",
	environment: "staging",
};
```

The application reads it through one module, and that module is the only place in the codebase allowed to know the deployment exists:

```ts
export const runtimeConfig = {
	apiUrl: read("apiUrl", "/api"),
	environment: read("environment", "development"),
} as const;
```

What you get is that the artifact you tested is the artifact you ship. Not a rebuild with different variables, the same bytes. A smoke test on staging means something again.

## What it costs

### A build-time config is simpler, and you give that up

`import.meta.env.VITE_API_URL` is one line and it is fully typed. The runtime version needs a loader, a default for when the file is missing, and some care about what happens before the config arrives. Sixty lines, give or take. Sixty lines you would not otherwise write.

### One origin means one blast radius

The front end and the API share a process now. PHP worker exhaustion takes the static assets down with it. We accept that, because a dead API makes the application useless anyway. It is still a real trade, and it is better said out loud than discovered.

### Local TLS stops being optional

Same origin with secure cookies means development has to be HTTPS too. On Linux browsers read their own NSS stores rather than the system one, so a fresh machine needs:

```bash
sudo apt install libnss3-tools
make trust-ca
```

Skip it and the certificate is refused, the service worker never registers, and the failure looks nothing like a certificate problem. Put it in the setup script, not in the README.

## Where I landed

The single origin was right without qualification.

The runtime configuration was also right, but it only pays off the third time you deploy, which means it feels like overhead for the first two. Both changes make the same bet: keep the differences between environments few and visible, so the thing you verified is the thing your users get.
