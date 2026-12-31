---
title: "Le prestataire de paiement qui répond en XML"
date: 2026-07-22
excerpt: "Stripe prend une carte. La plupart de nos clients au Gabon n'en ont pas. Brancher le mobile money sur une application Symfony m'a appris ce que coûte vraiment une intégration de paiement."
tags: [php, symfony, payment]
locale: fr
---

Transit'Up cote et suit des colis entre pays. Un client demande un prix, un agent répond par une cotation, la cotation devient une facture, et la facture doit être payée.

C'est à cette dernière étape que le projet a cessé de ressembler à une application web et s'est mis à ressembler au Gabon.

## Stripe était la moitié facile

Stripe a pris un après-midi. Une session de paiement, un webhook, un subscriber qui marque la facture payée :

```php
#[ORM\Column(length: 255, nullable: true)]
private ?string $checkoutSessionId = null;

#[ORM\Column(nullable: true)]
private ?\DateTimeImmutable $payedAt = null;
```

Deux colonnes et un événement. La documentation est bonne, le mode test est réel, et les cas d'échec portent un nom.

Puis j'ai regardé qui allait payer, concrètement. La plupart n'ont pas de carte. Ils ont Airtel Money ou Moov Money sur un téléphone, et le solde de ce portefeuille est l'argent qu'ils dépensent.

## L'autre moitié

Le mobile money au Gabon passe par un agrégateur local. L'intégration ne ressemble en rien à celle de Stripe.

Le callback arrive en POST avec un corps XML et aucun type de contenu digne de confiance :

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

Lire `php://input` à la main dans une application Symfony devrait vous mettre mal à l'aise. Ça m'a mis mal à l'aise. L'objet requête est juste là et il ne peut rien, parce que le corps n'est ni un formulaire ni du JSON, et le framework ne vous donnera pas d'objet pour une forme que personne n'a déclarée.

L'opérateur est un code à deux lettres. `AM` c'est Airtel Money, `MC` c'est Moov. Ils ne sont pas interchangeables : codes marchands différents, comportement de relance différent, et idées différentes sur la durée pendant laquelle un paiement peut rester en attente.

## Ce que ça a vraiment coûté

**Pas de mode test.** Il n'y a pas de bac à sable avec des soldes fictifs. Vérifier un parcours veut dire un vrai portefeuille et de vrais francs, donc la personne qui teste dépense son propre argent, et il y a une limite au nombre de fois où elle le fera.

**Pas de clé d'idempotence.** Le même callback peut arriver deux fois. Rien dans le protocole ne dit le contraire. C'est à la facture de refuser un second paiement, pas au handler :

```php
if ($invoice->isPayed()) return;
```

Une ligne, et c'est toute la différence entre un rapport de bug et un double crédit silencieux.

**Des prix dans la mauvaise unité.** Tout est coté en francs CFA, qui n'a pas de sous-unité, alors que toutes les bibliothèques de paiement du monde supposent des centimes. J'ai écrit une extension Twig pour que les templates arrêtent de deviner :

```php
// src/Twig/Extension/ConvertToXAFExtension.php
```

Ce fichier existe parce que l'alternative était une division par cent éparpillée dans cent cinquante templates.

## Le mot qui a coûté six semaines

L'entité s'appelle `Rating`. Dans cette application, un rating est une cotation : le prix qu'un agent met sur un envoi. Ça n'a rien à voir avec des étoiles ou des avis.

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

Sept états sur un objet dont le nom ne dit rien de vrai à un nouveau développeur. Tout le monde dans l'équipe savait ce que ça voulait dire. Aucun de ceux qui sont arrivés ensuite ne le savait, et chacun y a perdu un après-midi. Le mot métier est *cotation*, et *rating* est ce qu'on obtient quand on traduit un terme du domaine au lieu de le garder.

Je garderais le mot français aujourd'hui. Un contexte délimité est d'abord une décision sur la langue, et traduire la langue est la façon de la perdre.

## Où ça en est

J'ai démissionné du projet. Il appartient à l'entreprise et il continue sans moi.

Ce que j'en ai gardé, c'est la mesure : Stripe un après-midi, le mobile money trois semaines, et la partie vraiment difficile n'était pas le protocole. C'était que personne ne pouvait le tester sans dépenser son propre argent.
