---
title: "A Spike Is Not a Product, and Hapwn Is a Spike"
date: 2026-03-18
excerpt: "Hapwn was one question: can the sign-in live in Next.js while the data stays in API Platform? The answer is yes. The repository is honest about how far I got, and the admin page still says lorem ipsum."
tags: [typescript, auth, architecture]
locale: en
---

API Platform gives you a REST API over Doctrine entities for very little work. What it also gives you is its own idea of sessions, its own login, and a front end that has to speak its security.

I wanted to know whether I could take that half away. Put the sign-in, the session and the protected area in a Next.js application with Auth.js, and leave the backend answering only for its data.

## The shape

```ts
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const { email, password } = await signInSchema.parseAsync(credentials);
        const user = { username: "Serge", email };
        return user;
      },
    }),
  ],
  pages: { signIn: "/login" },
});
```

Four files hold the whole experiment: this one, a Zod schema, a login page and a protected page. That is enough to answer the question.

The part I wanted to see is `authorize`. It is the seam. Everything above it is Auth.js managing a cookie, and everything below it is whatever you want: a database, an LDAP, or a POST to API Platform's `/authentication_token`. The backend never learns that a browser exists; it is handed a token and asked for data.

## What validating in two places buys you

```ts
export const signInSchema = object({
  email: string({ required_error: "Email is required" })
    .min(1, "Email is required")
    .email("Invalid email"),
  password: string({ required_error: "Password is required" })
    .min(1, "Password is required")
    .max(32, "Password must be less than 32 characters"),
});
```

The same schema runs on the form and inside `authorize`. The form version is for the person typing. The `authorize` version is for everybody else, because `credentials` arrives as `Record<string, unknown>` from a POST that anyone can make, and parsing it is the only thing standing between a typo and a handler that assumes it got a string.

Note what is commented out:

```ts
// .min(8, "Password must be more than 8 characters")
```

I turned off the length minimum to stop having to type a real password while testing, and I did not turn it back on. That line is the whole genre of bug: a rule relaxed for a development convenience and never restored, sitting in a file that looks finished.

## Where I actually stopped

`authorize` returns a hard-coded user. No lookup, no password check. Whatever email you type, you are Serge.

```tsx
export default function Page() {
  return <>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</>
}
```

That is the admin page. The whole admin page.

I am leaving both as they are, and saying so here, because the alternative is a repository that looks like a product and is not one. Somebody who clones this and wires it to a real backend needs to know that the authentication does not authenticate yet.

## What I took from it

The question was answered: yes, the sign-in can live in the front end, and the seam is one function. That is worth knowing before you start a real project, and it took an evening rather than a sprint.

The habit I did not have then and have now is to write the stopping point down inside the repository. A spike that nobody labels becomes, six months later, a thing somebody builds on. The useful version of a `TODO.md` is not a list of features. It is one sentence saying what this does not do yet.
