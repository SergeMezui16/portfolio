---
title: "Le dossier que j'ai réussi par accident"
date: 2026-05-06
excerpt: "SpaceCoder a été mon premier vrai site. J'y ai écrit l'authentification à la main, en PHP, avant de savoir ce qu'un framework vous épargne. Un répertoire là-dedans s'est révélé être ce que j'allais passer cette année à faire exprès."
tags: [php, symfony, architecture]
locale: fr
---

SpaceCoder est fermé. Le code reste en ligne, parce qu'il dit honnêtement d'où je pars.

Ça a commencé comme un endroit pour partager des conseils et des outils pour s'approprier le numérique. C'est devenu le projet où j'ai appris le back-end, ce qui est autre chose et a pris bien plus longtemps.

## Ce qu'il y a dedans

Cinq cents fichiers. Neuf entités. JWT, reCAPTCHA, des QR codes, un mailer, un bus de messages, Turbo et Stimulus sur le front. Une `HappyNewYearCommand` qui existe parce que je voulais envoyer un message à tout le monde à minuit et que je ne savais pas qu'on pouvait planifier quoi que ce soit.

J'écrirais la plupart autrement aujourd'hui. Les contrôleurs en savent trop, les entités portent du comportement qui appartient à un service, et il y a quatre commandes console qui auraient dû n'en faire qu'une avec un argument.

## Le répertoire

Voici la partie que je n'avais pas prévue :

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

Regardez `Authentication/`. Il a son entité, son repository, ses formulaires, sa sécurité. Tout ce dont un sujet a besoin, au même endroit, et rien qui appartienne à quelqu'un d'autre.

C'est un contexte délimité. Je ne connaissais pas le terme. J'ai fait ce dossier parce que le code de connexion noyait le reste de `src/` et que je voulais le mettre de côté.

## Pourquoi ça a marché quand même

Deux raisons, et aucune n'était la compétence.

La première est que l'authentification a une frontière, qu'on la dessine ou non. Rien d'autre dans l'application n'a d'avis sur la façon dont un mot de passe est haché. La couture était déjà là ; il me restait juste à ne pas la traverser.

La seconde est que j'ai déplacé l'entité. `Authentication/Entity/User.php`, pas `Entity/User.php`. Cette seule décision est ce qui a rendu le dossier réel au lieu de décoratif, parce qu'elle obligeait toutes les autres parties de l'application à importer depuis `Authentication\` nommément. La dépendance est devenue visible dans les `use`.

## Pourquoi le reste n'a pas marché

`Controller/` à côté de `Admin/Controller/` et de `Api/Controller/`. `Entity/` à côté de `Authentication/Entity/`. La moitié de l'application est organisée par sujet et l'autre par couche, et la moitié organisée par couche est celle à laquelle je ne toucherais pas aujourd'hui.

Rien ne m'empêchait de les mélanger, parce que rien ne vérifiait. Aucun outil ne lisait l'arbre pour me dire qu'un contrôleur de `Controller/` allait piocher dans `Admin/Service/`. Je l'ai découvert en lisant.

C'est toute la différence entre ce projet et celui sur lequel j'ai passé cette année. L'arbre se ressemblait. L'un des deux avait Deptrac.

## Ce que j'en retiens

Un dossier qui tient l'entité d'un sujet, son repository et ses formulaires vaut plus que six dossiers qui tiennent une couche chacun. J'y suis arrivé par accident à dix-neuf ans et par argumentation à vingt-trois, et la version accidentelle n'était pas moins bonne. Elle n'était simplement pas tenue par un outil.

Lancez l'outil dès le premier jour. C'est le seul conseil que je donnerais à mon moi plus jeune, et il aurait eu où le ranger.
