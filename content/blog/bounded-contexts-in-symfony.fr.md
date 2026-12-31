---
title: Les contextes bornés ne sont qu'une arborescence, jusqu'à ce qu'ils ne le soient plus
date: 2026-08-21
excerpt: En découpant un monolithe Symfony en contextes bornés, l'arborescence a pris une après-midi. Décider ce que deux contextes ont le droit de se dire a pris des mois.
tags: [php, symfony, architecture]
locale: fr
---

J'ai passé l'essentiel de cette année à réécrire une plateforme de gestion de production, avec des agences, des usines et des dépôts, en partant d'un monolithe Symfony pour arriver à un ensemble de contextes bornés. L'arborescence est propre aujourd'hui :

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

Dessiner cet arbre a pris une après-midi. Lui donner un sens a pris des mois.

## Les dossiers ne sont pas l'architecture

La première version du découpage était un mensonge. Chaque contexte avait son dossier, et chaque contexte importait directement les entités de tous les autres. `Payroll` lisait un `Employee` dans `HumanResources`. `Sales` allait décrémenter le stock dans `Inventory`. Une modification sur une table cassait quatre modules. C'était toujours un monolithe, avec une meilleure signalétique.

Ce qui l'a rendu réel, c'est une règle de dépendance appliquée par un outil plutôt que par la discipline. Deptrac, dans notre cas :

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

`Sales` peut dépendre de `Shared` et de rien d'autre. La première exécution a remonté plusieurs centaines de violations. Ce nombre est la mesure honnête de la part du découpage qui n'existait que dans nos têtes.

Lancez l'outil dès le premier jour, avant de croire à l'arbre.

## Ce que coûte le franchissement d'une frontière

Une fois la règle appliquée, il faut répondre à la question qu'on évitait. Quand `Sales` a besoin du nom d'un employé, il se passe quoi ?

### Recopier la valeur

La plupart du temps, la donnée de l'autre contexte est un fait à un instant donné, pas une référence vivante. Une facture enregistre le nom du commercial qui l'a émise. Ce nom reste celui de la facture même si la personne se marie et en change. Le recopier n'est pas de la dénormalisation, c'est ce que le document veut dire.

### Demander par un port

Quand la valeur doit être à jour, le contexte demandeur déclare une interface dans son propre espace de noms et quelqu'un d'autre l'implémente :

```php
namespace App\Sales\Domain\Port;

interface EmployeeDirectory
{
    public function nameOf(EmployeeId $id): ?string;
}
```

`Sales` dépend de sa propre interface. L'implémentation vit dans la couche d'infrastructure et parle à `HumanResources`. Deptrac reste silencieux et la dépendance pointe dans le bon sens.

### Écouter un événement

Pour tout ce qui a la forme « quand X arrive, faire Y », un événement de domaine est la seule option qui n'attache pas les transactions des deux contextes l'une à l'autre. C'est aussi celle qui coûte le plus cher à déboguer à trois heures du matin. Nous l'utilisons là où elle gagne ce prix, pas par défaut.

## Ce que personne n'écrit

Un contexte borné est une décision sur le vocabulaire avant d'être une décision sur le code. `Archive` dans le contexte documentaire et `Archive` dans le contexte des ventes ont voulu dire deux choses différentes pendant six semaines avant que quelqu'un le remarque. Les deux équipes employaient le mot avec assurance. Aucune ne l'employait de la même façon.

Le correctif n'était pas technique. Nous avons écrit, dans un dossier `design/` que le code ne référence jamais, ce que chaque contexte entend par chaque mot. Personne ne le lit tous les jours. Tout le monde le lit le jour où deux contextes se contredisent.

## Est-ce que ça valait le coup

Pour un système avec une douzaine de domaines métier distincts et dix ans de règles accumulées, oui. La suite de tests d'un contexte tourne en quelques secondes, une modification de la paie ne peut pas casser la gestion de flotte, et un nouvel arrivant peut être utile dans un contexte sans tenir tout le système en tête.

Pour un système plus petit, ce serait de la cérémonie. Le découpage commence à se rembourser quand la chose qu'on découpe est trop grosse pour être tenue d'un seul coup, et pas avant.
