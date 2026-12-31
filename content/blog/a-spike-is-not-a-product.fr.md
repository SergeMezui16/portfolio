---
title: "Un spike n'est pas un produit, et Hapwn est un spike"
date: 2026-03-18
excerpt: "Hapwn posait une seule question : la connexion peut-elle vivre dans Next.js pendant que les données restent dans API Platform ? La réponse est oui. Le dépôt dit honnêtement jusqu'où je suis allé, et la page d'admin affiche encore du lorem ipsum."
tags: [typescript, auth, architecture]
locale: fr
---

API Platform vous donne une API REST sur des entités Doctrine pour très peu de travail. Il vous donne aussi sa propre idée des sessions, sa propre connexion, et un front qui doit parler sa sécurité.

Je voulais savoir si je pouvais lui enlever cette moitié. Mettre la connexion, la session et la zone protégée dans une application Next.js avec Auth.js, et laisser le backend ne répondre que de ses données.

## La forme

```ts
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const { email, password } = await signInSchema.parseAsync(credentials);
        const user = { username: "Serge", email };
        return user;
      },
    }),
  ],
  pages: { signIn: "/login" },
});
```

Quatre fichiers tiennent toute l'expérience : celui-ci, un schéma Zod, une page de connexion et une page protégée. C'est assez pour répondre à la question.

La partie que je voulais voir est `authorize`. C'est la couture. Au-dessus, c'est Auth.js qui gère un cookie ; en dessous, c'est ce que vous voulez : une base, un LDAP, ou un POST vers le `/authentication_token` d'API Platform. Le backend n'apprend jamais qu'un navigateur existe ; on lui tend un token et on lui demande des données.

## Ce que valider à deux endroits vous rapporte

```ts
export const signInSchema = object({
  email: string({ required_error: "Email is required" })
    .min(1, "Email is required")
    .email("Invalid email"),
  password: string({ required_error: "Password is required" })
    .min(1, "Password is required")
    .max(32, "Password must be less than 32 characters"),
});
```

Le même schéma tourne sur le formulaire et dans `authorize`. La version formulaire est pour la personne qui tape. La version `authorize` est pour tous les autres, parce que `credentials` arrive en `Record<string, unknown>` depuis un POST que n'importe qui peut faire, et que le parser est la seule chose entre une faute de frappe et un handler qui suppose avoir reçu une chaîne.

Remarquez ce qui est commenté :

```ts
// .min(8, "Password must be more than 8 characters")
```

J'ai coupé le minimum de longueur pour arrêter de taper un vrai mot de passe pendant les tests, et je ne l'ai jamais remis. Cette ligne est tout un genre de bug : une règle relâchée pour une commodité de développement et jamais rétablie, posée dans un fichier qui a l'air fini.

## Où je me suis arrêté pour de vrai

`authorize` renvoie un utilisateur en dur. Pas de recherche, pas de vérification de mot de passe. Quel que soit l'email tapé, vous êtes Serge.

```tsx
export default function Page() {
  return <>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</>
}
```

Voilà la page d'admin. Toute la page d'admin.

Je laisse les deux en l'état, et je le dis ici, parce que l'alternative est un dépôt qui ressemble à un produit sans en être un. Quelqu'un qui clone ça et le branche sur un vrai backend doit savoir que l'authentification n'authentifie pas encore.

## Ce que j'en ai tiré

La question a reçu sa réponse : oui, la connexion peut vivre dans le front, et la couture tient dans une fonction. Ça vaut d'être su avant de commencer un vrai projet, et ça a pris une soirée plutôt qu'un sprint.

L'habitude que je n'avais pas alors et que j'ai maintenant est d'écrire le point d'arrêt dans le dépôt lui-même. Un spike que personne n'étiquette devient, six mois plus tard, une chose sur laquelle quelqu'un construit. La version utile d'un `TODO.md` n'est pas une liste de fonctionnalités. C'est une phrase qui dit ce que ça ne fait pas encore.
