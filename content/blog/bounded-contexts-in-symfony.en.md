---
title: Bounded Contexts Are a Folder Structure Until They Are Not
date: 2026-08-21
excerpt: Splitting a Symfony monolith into bounded contexts, the directory layout was the afternoon's work. Deciding what two contexts are allowed to say to each other took months.
tags: [php, symfony, architecture]
locale: en
---

I spent most of this year rewriting a production management platform, with agencies, factories and depots, from a single Symfony monolith into a set of bounded contexts. The tree looks tidy now:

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

The first version of the split was a lie. Every context had its own directory, and every context imported every other context's entities directly. `Payroll` read an `Employee` from `HumanResources`. `Sales` reached into `Inventory` to decrement stock. A change to one table broke four modules. It was still a monolith, with better signage.

What made it real was a dependency rule enforced by a tool instead of by discipline. Deptrac, in our case:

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

`Sales` may depend on `Shared` and nothing else. The first run reported several hundred violations. That number is the honest measurement of how much of the split existed only in our heads.

Run the tool on day one, before you believe the tree.

## What crossing a boundary costs

Once the rule is enforced you have to answer the question you were avoiding. When `Sales` needs an employee's name, what happens?

### Copy the value

Most of the time the other context's data is a fact at a point in time, not a live reference. An invoice records the name of the salesperson who issued it. That name stays part of the invoice even if the person marries and changes it. Copying it here is not denormalisation, it is what the document means.

### Ask through a port

When the value has to be current, the asking context declares an interface in its own namespace and someone else implements it:

```php
namespace App\Sales\Domain\Port;

interface EmployeeDirectory
{
    public function nameOf(EmployeeId $id): ?string;
}
```

`Sales` depends on its own interface. The implementation lives in the infrastructure layer and talks to `HumanResources`. Deptrac stays quiet and the dependency points the right way.

### Listen for an event

For anything shaped like "when X happens, do Y", a domain event is the only option that does not tie the two contexts' transactions together. It is also the one that costs the most to debug at three in the morning. We use it where it earns that, and not as a default.

## The part nobody writes down

A bounded context is a decision about language before it is a decision about code. `Archive` in the documents context and `Archive` in the sales context meant two different things for six weeks before anyone noticed. Both teams used the word confidently. Neither used it the same way.

The fix was not technical. We wrote down, in a `design/` folder the code never references, what each context means by each word. Nobody reads it daily. Everybody reads it the day two contexts disagree.

## Was it worth it

For a system with a dozen distinct business areas and a decade of accumulated rules, yes. The test suite for one context runs in seconds, a change to payroll cannot break fleet management, and a new developer can be useful inside one context without holding the whole system in their head.

For a smaller system this would be ceremony. The split starts paying when the thing you are splitting is too big to hold at once, and not before.
