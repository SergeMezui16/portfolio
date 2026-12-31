---
title: Une seule origine, une seule image, trois environnements
date: 2026-06-14
excerpt: Servir le front et l'API depuis la même origine a supprimé toute une catégorie de bugs. Sortir du bundle chaque valeur propre à un environnement a supprimé le reste.
tags: [docker, caddy, devops]
locale: fr
---

Pendant longtemps notre front tournait sur un port et l'API sur un autre, un proxy du serveur de dev recousant les deux. Tout marchait en développement. En production, c'étaient deux déploiements séparés derrière des règles séparées, et les différences entre les deux étaient l'endroit où vivaient les bugs.

Les cookies, surtout. Toujours les cookies.

## Le changement

Un seul conteneur. FrankenPHP, c'est-à-dire Caddy et PHP dans le même processus, sert l'API et le build statique du front depuis la même origine :

```
https://app.example.com/        → dist/index.html
https://app.example.com/api/*   → PHP
```

Pas de CORS. Pas de preflight. Pas de `SameSite=None` à négocier, puisque plus rien n'est cross-site. Un cookie de session posé par l'API est un cookie que la page a déjà.

Ce dernier point nous a coûté une journée avant le changement. Un `Set-Cookie` portant `SameSite=None` sans `Secure` est rejeté par le navigateur sans un mot, *la suppression comprise*. C'est comme ça que la déconnexion a cessé de fonctionner pendant que la connexion marchait toujours. La pose et l'effacement vivaient dans deux fichiers de configuration qui avaient divergé. Une seule origine fait disparaître la question.

## Rien de propre à un environnement dans le bundle

La seconde moitié est une règle à laquelle nous tenons : **une seule image sert le développement, la préproduction et la production.** Si le bundle contient une URL d'API, ce n'est pas le cas.

Ce qui diffère est lu au démarrage dans un fichier écrit par le serveur web :

```js
// /config.js, écrit par le conteneur au boot
window.__RUNTIME_CONFIG__ = {
	apiUrl: "https://app.example.com/api",
	sentryDsn: "https://…",
	environment: "staging",
};
```

L'application le lit par un seul module, et ce module est le seul endroit du code autorisé à savoir que le déploiement existe :

```ts
export const runtimeConfig = {
	apiUrl: read("apiUrl", "/api"),
	environment: read("environment", "development"),
} as const;
```

Ce qu'on y gagne, c'est que l'artefact testé est l'artefact livré. Pas une reconstruction avec d'autres variables, les mêmes octets. Un test de fumée en préproduction veut de nouveau dire quelque chose.

## Ce que ça coûte

### Une configuration au build est plus simple, et on y renonce

`import.meta.env.VITE_API_URL`, c'est une ligne et c'est entièrement typé. La version à l'exécution demande un chargeur, une valeur par défaut quand le fichier manque, et un peu d'attention sur ce qui se passe avant que la configuration arrive. Soixante lignes, à peu près. Soixante lignes que vous n'écririez pas autrement.

### Une seule origine, un seul rayon d'explosion

Le front et l'API partagent un processus désormais. Un épuisement des workers PHP emporte les fichiers statiques avec lui. Nous l'acceptons, parce qu'une API à terre rend l'application inutile de toute façon. C'est quand même un vrai arbitrage, et il vaut mieux le dire que le découvrir.

### Le TLS local cesse d'être optionnel

La même origine avec des cookies sécurisés impose du HTTPS en développement aussi. Sous Linux, les navigateurs lisent leurs propres magasins NSS plutôt que celui du système, donc une machine neuve a besoin de :

```bash
sudo apt install libnss3-tools
make trust-ca
```

Oubliez-le et le certificat est refusé, le service worker ne s'enregistre jamais, et la panne ne ressemble en rien à un problème de certificat. Mettez-le dans le script d'installation, pas dans le README.

## Où j'en suis

L'origine unique était juste, sans réserve.

La configuration à l'exécution était juste aussi, mais elle ne se rembourse qu'au troisième déploiement, ce qui veut dire qu'elle ressemble à de la surcharge pendant les deux premiers. Les deux changements font le même pari : garder les différences entre environnements rares et visibles, pour que la chose vérifiée soit la chose que reçoivent vos utilisateurs.
