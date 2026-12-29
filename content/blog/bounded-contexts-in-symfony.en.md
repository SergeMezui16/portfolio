---
title: Bounded Contexts Are a Folder Structure Until They Are Not
date: 2026-08-21
excerpt: Rewriting a monolith as a set of bounded contexts taught me that the directory layout is the easy part. The hard part is deciding what two contexts are allowed to say to each other.
tags: [php, symfony, architecture]
locale: en
---

I spent most of this year rewriting a production management platform — agencies, factories, depots — from a single Symfony monolith into a set of bounded contexts. The folder tree looks tidy now:

```
backend/src/
├── Finance/
├── Fleet/
├── HumanResources/
├── Inventory/
├── Payroll/
├── Production/
├── Sales/
└── Shared/
```

Drawing that tree took an afternoon. Making it mean something took months.

## The folders are not the architecture

The first version of the split was a lie. Every context had its own directory, and every context imported every other context's entities directly. `Payroll` read an `Employee` from `HumanResources`, `Sales` reached into `Inventory` to decrement stock, and a change to one table broke four modules. We had a monolith with better signage.

What made it real was a dependency rule enforced by a tool rather than by discipline. Deptrac, in our case:

```yaml
layers:
  - name: Sales
    collectors:
      - type: directory
        value: src/Sales/.*
ruleset:
  Sales:
    - Shared
```

`Sales` may depend on `Shared` and nothing else. The first run reported several hundred violations. That number was the honest measurement of how much of the split existed only in our heads.

## What crossing a boundary costs

Once the rule is enforced, you have to answer a question you were avoiding: when `Sales` needs to know an employee's name, what happens?

There are three honest answers, and we used all three.

### Copy the value

Most of the time the other context's data is a fact at a point in time, not a live reference. An invoice records the name of the salesperson who issued it. That name is part of the invoice forever, even if the person marries and changes it. Copying it is not denormalisation — it is correctness.

### Ask through a port

When the value must be current, the asking context declares an interface in its own namespace and someone else implements it:

```php
namespace App\Sales\Domain\Port;

interface EmployeeDirectory
{
    public function nameOf(EmployeeId $id): ?string;
}
```

`Sales` depends on its own interface. The implementation lives in the infrastructure layer and talks to `HumanResources`. Deptrac stays quiet, and the dependency points the right way.

### Listen for an event

For anything that is "when X happens, do Y", a domain event is the only option that does not couple the two contexts' transactions together. It is also the one that costs the most to debug at three in the morning, so we use it where it earns its keep and not as a default.

## The part nobody writes down

A bounded context is a decision about language, not about code. `Archive` in our documents context and `Archive` in the sales context meant two different things for six weeks before anyone noticed, because both teams used the word confidently and neither used it the same way.

The fix was not technical. It was writing down, in a `design/` folder that the code never references, what each context means by each word. Nobody reads it daily. Everybody reads it the day two contexts disagree, and that is enough to justify it.

## Was it worth it

For a system with a dozen distinct business areas and a decade of accumulated rules: yes, clearly. The test suite per context runs in seconds, a change to payroll cannot break fleet management, and a new developer can be useful inside one context without holding the whole system in their head.

For a smaller system, this would be ceremony. The split pays for itself exactly when the thing you are splitting is too big to hold at once — and not one line of code before.
