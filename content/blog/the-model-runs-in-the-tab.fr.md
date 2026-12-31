---
title: "Le modèle tourne dans l'onglet"
date: 2026-10-28
excerpt: "remove-bg détoure une photo sans jamais l'envoyer. Pas de serveur, pas de facture, pas de politique de confidentialité à écrire. Ce que ça coûte, ce sont les quatre secondes où la page doit rester vivante."
tags: [react, ai, performance]
locale: fr
---

Tous les détoureurs que j'avais utilisés voulaient la photo. Vous envoyez, ils traitent, vous téléchargez. Quelque part au milieu, votre visage se trouve sur un disque que vous ne contrôlez pas, et le palier gratuit s'arrête à la onzième image.

`@imgly/background-removal` fait tourner le modèle dans le navigateur. Ça change toute la forme du problème :

```ts
const remove = async (image: File) => {
  setIsLoading(true);
  const res = await imglyRemoveBackground(image, {
    ...config,
    process: (key: string) => setKey(key),
  });
  setIsLoading(false);
  return res;
};
```

Six lignes, et l'image ne quitte jamais la machine. Pas d'endpoint d'envoi, pas de bucket, pas de politique de rétention, pas de facture.

## Ce qu'on paie à la place

**Le premier passage télécharge le modèle.** Plusieurs mégaoctets de poids ONNX, récupérés au premier clic et mis en cache par le navigateur ensuite. Le premier utilisateur de la journée attend ; le second non. Sur une connexion lente, cette première attente est assez longue pour que quelqu'un ferme l'onglet, et rien dans un indicateur tournant ne lui dit pourquoi.

C'est à ça que sert le callback `process`. La bibliothèque indique l'étape atteinte :

```
étape 1 : upload   => récupération des modèles
étape 2 : remove   => chargement d'onnxruntime
étape 3 : download => calcul
```

Ces trois noms sont la seule progression honnête qu'on puisse afficher. Un pourcentage serait un mensonge, parce que les trois étapes prennent des temps très différents selon que les poids sont déjà en cache ou non.

**Le thread principal.** Le calcul est lourd, et un calcul lourd dans un onglet est un onglet qui ne répond plus. Défilement saccadé, bouton qui ne s'enfonce pas, animation figée à mi-course. La bibliothèque travaille hors du thread principal, mais la page autour doit quand même être écrite comme si rien ne revenait avant un moment.

Ma première version affichait juste le mot « Chargement ». Personne n'attend quatre secondes de silence sans se demander s'il a cassé quelque chose, alors j'ai mis un compteur à côté :

```tsx
const [count, action] = useCountdown({ countStart: 0, intervalMs: 1000, isIncrement: true });
```

Un nombre qui monte n'est pas une progression. C'est une preuve de vie, et c'est ce dont les gens ont réellement besoin.

## La ligne de config que je n'aime pas

```ts
const config: Config = {
  fetchArgs: { mode: 'no-cors' },
  debug: true,
};
```

`mode: 'no-cors'` est là parce que l'hébergeur du modèle n'envoyait pas les en-têtes que j'attendais et que j'ai fait disparaître l'erreur au lieu de la comprendre. Une réponse opaque est une réponse qu'on ne peut ni lire ni vérifier, et je n'ai aucun moyen de distinguer un téléchargement corrompu d'un bon.

`debug: true` part en production. Il imprime chaque étape dans la console de tous ceux qui utilisent la page.

Ces deux lignes sont la marque d'un projet qui marche et qui n'est pas fini. Je les note plutôt que de les corriger discrètement d'abord, parce que l'écart entre « ça marche » et « c'est fini » tient exactement dans ces deux lignes, et qu'il est d'habitude invisible de l'extérieur.

## Où ça en est

En développement. Il détoure correctement, ce qui était la question posée. Il reste ce qui en ferait quelque chose qu'on tend à quelqu'un d'autre : un vrai texte de progression, une zone de dépôt au lieu d'un champ fichier, et comprendre cet en-tête CORS.

Ce qui vaut d'être gardé, c'est l'arbitrage. Un serveur m'aurait donné une barre de progression, une file et une relance. Il m'aurait aussi donné une facture, une politique de confidentialité et les photos des autres sur mon disque. Pour cet outil, c'est le mauvais côté du marché.
