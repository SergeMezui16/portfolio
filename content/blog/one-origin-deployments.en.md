---
title: One Origin, One Image, Three Environments
date: 2026-06-14
excerpt: Serving the front end and the API from the same origin removed an entire category of bugs — and baking nothing environment-specific into the bundle removed the rest.
tags: [docker, caddy, devops]
locale: en
---

For a long time our front end ran on one port and the API on another, with a dev-server proxy stitching them together. Everything worked in development. In production, the two were separate deployments behind separate rules, and the differences between them were where the bugs lived.

Cookies, mostly. Always cookies.

## The change

One container. FrankenPHP — Caddy and PHP in the same process — serves the API and the static front-end build from the same origin:

```
https://app.example.com/        → dist/index.html
https://app.example.com/api/*   → PHP
```

No CORS. No preflight. No `SameSite=None` negotiation, because nothing is cross-site any more. A session cookie set by the API is simply a cookie the page already has.

That last point deserves emphasis, because it cost us a day before the change. A `Set-Cookie` carrying `SameSite=None` without `Secure` is silently dropped by the browser — *including the deletion*, which is how logout stopped working while login kept working. The setting and the clearing lived in different configuration files, and they had drifted apart. Same origin makes the whole question disappear.

## Nothing environment-specific in the bundle

The second half is a rule we hold firmly: **one image serves development, staging and production.** If the bundle contains an API URL, it does not.

What differs is read at start-up from a file the web server generates:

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

The payoff is that the artifact you tested is the artifact you ship. Not a rebuild with different variables — the same bytes. A staging smoke test means something again.

## What it costs

### A build-time config is simpler, and you give that up

`import.meta.env.VITE_API_URL` is one line and it is fully typed. The runtime version needs a loader, a default for when the file is missing, and a small amount of care about what happens before the config arrives. It is maybe sixty lines total, but they are sixty lines you would not otherwise write.

### A single origin means a single blast radius

The front end and the API now share a process. A PHP worker exhaustion takes the static assets down with it. For us that is acceptable — if the API is down the app is useless anyway — but it is a real trade and worth saying out loud rather than discovering.

### Local TLS is no longer optional

Same-origin with secure cookies means development has to be HTTPS too. On Linux that means browsers read their own NSS stores rather than the system one, so a fresh machine needs:

```bash
sudo apt install libnss3-tools
make trust-ca
```

Miss it and the certificate is refused, the service worker never registers, and the failure looks nothing like a certificate problem.

## Where I landed

The single origin was unambiguously right. The runtime configuration was right but is the kind of decision that only pays off the third time you deploy, which means it feels like overhead for the first two.

Both of them are the same bet, really: make the differences between environments explicit and few, so that the thing you verified is the thing your users get.
