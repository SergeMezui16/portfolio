---
title: Ce que j'ai perdu en quittant Next.js
date: 2026-11-18
excerpt: J'ai réécrit ce site sur TanStack Start alors que rien ne cassait dans la version Next.js. Voici ce que ça a coûté, point par point.
tags: [tanstack, react, architecture]
locale: fr
---

La première version de ce site était un projet Next.js App Router déployé sur Vercel. Elle marchait. Rien n'était cassé, rien n'était lent, aucune échéance ne me poussait. Je l'ai quand même réécrite sur TanStack Start.

## Ce que je cherchais

Le typage des routes, de bout en bout.

Dans la version Next.js, chaque information portée par l'URL arrivait en `string | null` et devait être revalidée à la main en haut d'un composant. La locale, le filtre par tag, le slug d'un article. Trois choses à rater, et j'en ai raté deux au moins une fois.

TanStack Router fait de la route la source de vérité :

```ts
export const Route = createFileRoute("/{-$locale}/blog/")({
	validateSearch: z.object({
		tag: z.string().optional().catch(undefined),
	}),
	loader: ({ params }) => listPosts(resolveLocale(params.locale)),
	component: PostListScreen,
});
```

`Route.useSearch()` renvoie `{ tag?: string }`, et rien d'autre. La validation est posée à côté de la déclaration de ce que l'URL veut dire, c'est-à-dire au seul endroit d'où elle ne peut pas dériver.

## Ce que ça a coûté

**L'optimisation des images.** `next/image` est bon. Le remplacer par `<img>`, c'est penser soi-même aux dimensions, au `loading="lazy"` et à la conversion de format. Pour une douzaine de captures, c'est une après-midi de travail. Sur un site riche en contenu, ce serait une vraie facture et je trancherais autrement.

**Le déploiement.** Next.js sur Vercel, c'est un `git push`. TanStack Start produit une sortie Nitro, qui peut aller n'importe où, et « n'importe où » est désormais une décision que je dois prendre. C'est tout l'intérêt du changement, et ce n'est pas gratuit. Ce dépôt n'a toujours aucune cible de déploiement configurée ; Nitro retombe sur un simple serveur Node.

**Les Server Components.** Je n'en utilise aucun ici et ils ne me manquent pas sur un site dont le contenu tient en huit fichiers markdown. Sur une application avec une vraie couche de données, le calcul change.

## Ce que je n'avais pas prévu

À quel point tout ça avait été de la magie.

Les polices, d'abord. `next/font` s'occupait du sous-ensemble de caractères, du préchargement et de la politique `font-display`. Écrire les règles `@font-face` à la main m'a pris vingt minutes, et je sais maintenant ce que le navigateur en fait.

La chaîne markdown, ensuite. Le blog n'existait pas dans la version Next.js. Ici, les articles sont compilés au build, dans un plugin Vite :

```ts
export function markdown(options: { defaultLocale: string }): Plugin {
	return {
		name: "portfolio:markdown",
		enforce: "pre",
		async transform(_code, id) {
			if (!id.endsWith(".md")) return null;
			// frontmatter, marked, shiki, sanitize, tout au build
		},
	};
}
```

Ce fichier fait 273 lignes. Aucun parseur markdown n'arrive au navigateur, et la coloration syntaxique ne coûte rien au lecteur. Je ne l'aurais pas écrit si un framework m'avait tendu une option `mdx`.

## Est-ce que je le referais

Pour ce site, oui.

Pour un projet client avec une échéance, non. Next.js sur Vercel reste le chemin le plus court entre une idée et une URL, et ce que j'ai abandonné est exactement ce que ce chemin vous donne.
