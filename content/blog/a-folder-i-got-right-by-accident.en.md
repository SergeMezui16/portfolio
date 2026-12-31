---
title: "The Folder I Got Right by Accident"
date: 2026-05-06
excerpt: "SpaceCoder was my first real site. I wrote the authentication by hand, in PHP, before I knew what a framework spares you. One directory in it turned out to be the thing I would spend this year doing on purpose."
tags: [php, symfony, architecture]
locale: en
---

SpaceCoder is closed. The code is still up, because it is the honest record of where I started.

It began as a place to share tips and tools for getting comfortable with digital work. It became the project where I learned the backend, which is a different thing and took much longer.

## What is in it

Five hundred files. Nine entities. JWT, reCAPTCHA, QR codes, a mailer, a message bus, Turbo and Stimulus on the front. A `HappyNewYearCommand` that exists because I wanted to send everyone a message at midnight and did not know you could schedule anything.

Most of it I would write differently now. The controllers know too much, the entities carry behaviour that belongs in a service, and there are four console commands that should have been one with an argument.

## The directory

This is the part I did not plan:

```
src/
├── Admin/
│   ├── Controller/
│   └── Service/
├── Api/
│   ├── Controller/
│   ├── EventSubscriber/
│   ├── Security/
│   └── Serializer/
├── Authentication/
│   ├── Controller/
│   ├── Entity/
│   ├── EventSubscriber/
│   ├── Form/
│   ├── Model/
│   ├── Repository/
│   └── Security/
├── Controller/
├── Entity/
└── Command/
```

Look at `Authentication/`. It has its own entity, its own repository, its own forms, its own security. Everything one subject needs, in one place, and nothing of anyone else's.

That is a bounded context. I did not know the term. I made that folder because the login code was drowning the rest of `src/` and I wanted it out of the way.

## Why it worked anyway

Two reasons, and neither of them was skill.

The first is that authentication has a boundary whether you draw one or not. Nothing else in the application has an opinion about how a password is hashed. The seam was already there; I only had to not cut across it.

The second is that I moved the entity. `Authentication/Entity/User.php`, not `Entity/User.php`. That single decision is what made the folder real instead of decorative, because it meant every other part of the application had to import from `Authentication\` by name. The dependency became visible in the `use` statements.

## Why the rest of it did not

`Controller/` next to `Admin/Controller/` and `Api/Controller/`. `Entity/` next to `Authentication/Entity/`. Half the application is organised by subject and half by layer, and the half organised by layer is the half I would not touch today.

Nothing stopped me from mixing them, because nothing was checking. No tool read the tree and told me a controller in `Controller/` was reaching into `Admin/Service/`. I found out by reading.

That is the whole difference between this project and the one I spent this year on. The tree looked similar. One of them had Deptrac.

## What I take from it

A folder that holds one subject's entity, its repository and its forms is worth more than six folders that hold one layer each. I got there by accident at nineteen and by argument at twenty-three, and the accidental version was not worse. It was just unenforced.

Run the tool on day one. That advice is the only thing I would hand my younger self, and he would have had somewhere to put it.
