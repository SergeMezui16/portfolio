---
title: Les contextes bornés ne sont qu'une arborescence, jusqu'au jour où
date: 2026-08-21
excerpt: Réécrire un monolithe en contextes bornés m'a appris que l'arborescence est la partie facile. La partie difficile, c'est de décider ce que deux contextes ont le droit de se dire.
tags: [php, symfony, architecture]
locale: fr
---

J'ai passé l'essentiel de cette année à réécrire une plateforme de gestion de production — agences, usines, dépôts — d'un monolithe Symfony unique vers un ensemble de contextes bornés. L'arborescence a fière allure aujourd'hui :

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

La première version du découpage était un mensonge. Chaque contexte avait son répertoire, et chaque contexte importait directement les entités de tous les autres. `Payroll` lisait un `Employee` dans `HumanResources`, `Sales` plongeait dans `Inventory` pour décrémenter du stock, et une modification de table cassait quatre modules. Nous avions un monolithe mieux signalisé.

Ce qui l'a rendu réel, c'est une règle de dépendance imposée par un outil plutôt que par la discipline. Deptrac, en l'occurrence :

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

`Sales` peut dépendre de `Shared` et de rien d'autre. Le premier passage a signalé plusieurs centaines de violations. Ce nombre était la mesure honnête de la part du découpage qui n'existait que dans nos têtes.

## Ce que coûte le franchissement d'une frontière

Une fois la règle imposée, il faut répondre à une question qu'on évitait : quand `Sales` a besoin du nom d'un employé, que se passe-t-il ?

Il y a trois réponses honnêtes, et nous avons utilisé les trois.

### Copier la valeur

La plupart du temps, la donnée de l'autre contexte est un fait daté, pas une référence vivante. Une facture consigne le nom du commercial qui l'a émise. Ce nom fait partie de la facture pour toujours, même si la personne se marie et en change. Le copier n'est pas de la dénormalisation — c'est de la justesse.

### Demander par un port

Quand la valeur doit être à jour, le contexte demandeur déclare une interface dans son propre espace de noms et quelqu'un d'autre l'implémente :

```php
namespace App\Sales\Domain\Port;

interface EmployeeDirectory
{
    public function nameOf(EmployeeId $id): ?string;
}
```

`Sales` dépend de sa propre interface. L'implémentation vit dans la couche infrastructure et parle à `HumanResources`. Deptrac reste silencieux, et la dépendance pointe dans le bon sens.

### Écouter un événement

Pour tout ce qui relève du « quand X arrive, faire Y », un événement de domaine est la seule option qui ne couple pas les transactions des deux contextes. C'est aussi celle qui coûte le plus cher à déboguer à trois heures du matin, alors nous l'employons là où elle le mérite et pas par défaut.

## Ce que personne n'écrit

Un contexte borné est une décision sur le langage, pas sur le code. `Archive` dans notre contexte documentaire et `Archive` dans le contexte commercial ont désigné deux choses différentes pendant six semaines avant que quiconque s'en aperçoive, parce que les deux équipes employaient le mot avec assurance et qu'aucune ne l'employait pareil.

Le correctif n'était pas technique. Il a consisté à écrire, dans un dossier `design/` que le code ne cite jamais, ce que chaque contexte entend par chaque mot. Personne ne le lit au quotidien. Tout le monde le lit le jour où deux contextes se contredisent, et ça suffit à le justifier.

## Est-ce que ça valait le coup

Pour un système avec une douzaine de domaines métier distincts et dix ans de règles accumulées : oui, clairement. La suite de tests d'un contexte tourne en quelques secondes, une modification de la paie ne peut pas casser la gestion de flotte, et un nouveau développeur peut être utile dans un contexte sans tenir tout le système dans sa tête.

Pour un système plus petit, ce serait du cérémonial. Le découpage se rentabilise exactement au moment où la chose à découper devient trop grosse pour être tenue d'un seul tenant — et pas une ligne de code plus tôt.
