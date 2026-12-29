---
title: Une seule origine, une seule image, trois environnements
date: 2026-06-14
excerpt: Servir le front et l'API depuis la même origine a supprimé toute une catégorie de bugs — et ne rien figer de spécifique à un environnement dans le bundle a supprimé le reste.
tags: [docker, caddy, devops]
locale: fr
---

Pendant longtemps, notre front tournait sur un port et l'API sur un autre, avec un proxy du serveur de dev pour les recoudre. Tout fonctionnait en développement. En production, les deux étaient des déploiements séparés derrière des règles séparées, et c'est dans les écarts entre les deux que vivaient les bugs.

Des histoires de cookies, surtout. Toujours des cookies.

## Le changement

Un seul conteneur. FrankenPHP — Caddy et PHP dans le même processus — sert l'API et le build statique du front depuis la même origine :

```
https://app.example.com/        → dist/index.html
https://app.example.com/api/*   → PHP
```

Pas de CORS. Pas de preflight. Pas de négociation `SameSite=None`, parce que plus rien n'est cross-site. Un cookie de session posé par l'API est simplement un cookie que la page possède déjà.

Ce dernier point mérite d'être souligné, parce qu'il nous a coûté une journée avant le changement. Un `Set-Cookie` portant `SameSite=None` sans `Secure` est silencieusement rejeté par le navigateur — *y compris la suppression*, et c'est comme ça que la déconnexion a cessé de fonctionner pendant que la connexion marchait toujours. La pose et l'effacement vivaient dans des fichiers de configuration différents, et ils avaient divergé. La même origine fait disparaître toute la question.

## Rien de spécifique à un environnement dans le bundle

La seconde moitié est une règle que nous tenons fermement : **une seule image sert le développement, la préproduction et la production.** Si le bundle contient une URL d'API, c'est qu'elle n'en est pas une.

Ce qui diffère est lu au démarrage dans un fichier que le serveur web génère :

```js
// /config.js, écrit par le conteneur au boot
window.__RUNTIME_CONFIG__ = {
	apiUrl: "https://app.example.com/api",
	sentryDsn: "https://…",
	environment: "staging",
};
```

L'application le lit par un seul module, et ce module est le seul endroit de la base de code autorisé à savoir que le déploiement existe :

```ts
export const runtimeConfig = {
	apiUrl: read("apiUrl", "/api"),
	environment: read("environment", "development"),
} as const;
```

Le gain, c'est que l'artefact testé est l'artefact livré. Pas une reconstruction avec d'autres variables — les mêmes octets. Un test de fumée en préproduction veut de nouveau dire quelque chose.

## Ce que ça coûte

### Une configuration au build est plus simple, et on y renonce

`import.meta.env.VITE_API_URL` tient en une ligne et est entièrement typé. La version runtime demande un chargeur, une valeur par défaut quand le fichier manque, et un peu de soin sur ce qui se passe avant l'arrivée de la configuration. Une soixantaine de lignes en tout, mais soixante lignes que vous n'auriez pas écrites autrement.

### Une seule origine, c'est un seul rayon d'explosion

Le front et l'API partagent désormais un processus. Un épuisement des workers PHP emporte les fichiers statiques avec lui. Pour nous c'est acceptable — si l'API est à terre l'application ne sert à rien de toute façon — mais c'est un vrai arbitrage, qui mérite d'être dit plutôt que découvert.

### Le TLS local n'est plus optionnel

Même origine avec des cookies sécurisés signifie que le développement doit aussi passer en HTTPS. Sous Linux, les navigateurs lisent leurs propres bases NSS et non le magasin système, donc une machine neuve a besoin de :

```bash
sudo apt install libnss3-tools
make trust-ca
```

Oubliez-le et le certificat est refusé, le service worker ne s'enregistre jamais, et la panne ne ressemble en rien à un problème de certificat.

## Où j'en suis

L'origine unique était sans ambiguïté le bon choix. La configuration au runtime était le bon choix aussi, mais c'est le genre de décision qui ne se rentabilise qu'au troisième déploiement, ce qui veut dire qu'elle ressemble à de la surcharge pendant les deux premiers.

Les deux sont le même pari, au fond : rendre les différences entre environnements explicites et peu nombreuses, pour que ce que vous avez vérifié soit ce que vos utilisateurs reçoivent.
