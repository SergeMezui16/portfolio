---
title: "The Payment Provider That Answers in XML"
date: 2026-07-22
excerpt: "Stripe takes a card. Most of our customers in Gabon do not have one. Wiring mobile money into a Symfony application taught me what a payment integration really costs."
tags: [php, symfony, payment]
locale: en
---

Transit'Up quotes and tracks parcels between countries. A customer asks for a price, an agent answers with a quote, the quote becomes an invoice, and the invoice has to be paid.

That last step is where the project stopped looking like a web application and started looking like Gabon.

## Stripe was the easy half

Stripe took an afternoon. A checkout session, a webhook, a subscriber that marks the invoice paid:

```php
#[ORM\Column(length: 255, nullable: true)]
private ?string $checkoutSessionId = null;

#[ORM\Column(nullable: true)]
private ?\DateTimeImmutable $payedAt = null;
```

Two columns and an event. The documentation is good, the test mode is real, and the failure cases are named.

Then I looked at who was actually going to pay. Most of them do not have a card. They have Airtel Money or Moov Money on a phone, and the balance in that wallet is the money they spend.

## The other half

Mobile money in Gabon goes through a local aggregator. The integration is nothing like Stripe's.

The callback arrives as a POST with an XML body and no content type worth trusting:

```php
public function handle(): void
{
    $data = @file_get_contents('php://input');
    $payload = (new \SimpleXMLElement($data))[0];

    $ref = $payload->REFERENCE_MARCHAND;
    $status = $payload->STATUT;
    $token = $payload->TOKEN;
}
```

Reading `php://input` by hand in a Symfony application should make you uncomfortable. It made me uncomfortable. The request object is right there and it cannot help, because the body is not a form and not JSON, and the framework will not hand you an object for a shape nobody declared.

The operator is a two-letter code. `AM` is Airtel Money, `MC` is Moov. They are not interchangeable: they have different merchant codes, different retry behaviour and different ideas about how long a payment may stay pending.

## What this actually cost

**No test mode.** There is no sandbox with fake balances. Verifying a flow means a real wallet and real francs, which means the person testing is spending their own money and there is a limit to how many times they will do it.

**No idempotency key.** The same callback can arrive twice. Nothing in the protocol says it will not. The invoice has to be the thing that refuses a second payment, not the handler:

```php
if ($invoice->isPayed()) return;
```

One line, and it is the whole difference between a bug report and a silent double credit.

**Prices in the wrong unit.** Everything is quoted in CFA francs, which has no subunit, while every payment library in the world assumes cents. I wrote a Twig extension so the templates could stop guessing:

```php
// src/Twig/Extension/ConvertToXAFExtension.php
```

That file exists because the alternative was a division by a hundred scattered across a hundred and fifty templates.

## The word that cost six weeks

The entity is called `Rating`. In this application a rating is a quote: the price an agent puts on a shipment. It has nothing to do with stars or reviews.

```php
enum RatingStatus: string
{
    case INIT = 'init';
    case PENDING = 'pending';
    case ACCEPTED = 'accepted';
    case REJECTED = 'rejected';
    case INVOICED = 'invoiced';
    case ENDED = 'ended';
    case LEFT = 'abandoned';
}
```

Seven states on an object whose name tells a new developer nothing true. Everyone on the team knew what it meant. Nobody who joined did, and each of them lost an afternoon to it. The French word is *cotation*, and *rating* is what you get when you translate a domain term instead of keeping it.

I would keep the French word now. A bounded context is a decision about language first, and translating the language is how you lose it.

## Where it stands

I resigned from the project. It belongs to the company and it keeps running without me.

What I took with me is the measurement: Stripe was one afternoon, mobile money was three weeks, and the part that was genuinely hard was not the protocol. It was that nobody could test it without spending their own money.
