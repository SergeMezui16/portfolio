---
title: Ce que j'ai perdu en quittant Next.js
date: 2026-11-18
excerpt: Migrer ce portfolio vers TanStack Start n'avait pas grand-chose à voir avec la performance. C'était pour savoir ce que le framework faisait à ma place. Voici le bilan honnête.
tags: [tanstack, react, architecture]
locale: fr
---

La première version de ce site était un projet Next.js App Router déployé sur Vercel. Ça marchait. Rien n'était cassé, rien n'était lent, aucune échéance ne me poussait. Je l'ai quand même réécrit sur TanStack Start, et le plus intéressant dans cette décision n'est pas ce que mesurent les benchmarks.

## Ce que je voulais vraiment

Le typage des routes, de bout en bout. Dans la version Next.js, chaque information portée par l'URL arrivait en `string | null` et devait être revalidée à la main en haut d'un composant. La locale, le filtre par tag, le slug d'un article — à chaque fois un petit acte de foi.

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

`Route.useSearch()` renvoie désormais `{ tag?: string }` et rien d'autre. La validation vit à côté de la déclaration de ce que l'URL signifie, c'est-à-dire au seul endroit où elle ne peut pas s'en éloigner.

## Ce que j'ai perdu, par ordre de douleur

### L'optimisation des images

`next/image` est réellement bon, et le remplacer par `<img>` signifie que je m'occupe maintenant moi-même des dimensions, du `loading="lazy"` et de la conversion de format. Pour un portfolio avec une douzaine de captures, c'est une après-midi de travail, une fois. Pour un site riche en contenu, ce serait un vrai coût, et je le pèserais autrement.

### Le déploiement

Next.js sur Vercel, c'est un `git push`. TanStack Start produit une sortie Nitro, qui peut aller n'importe où — et « n'importe où » est une décision à prendre plutôt qu'une décision déjà prise pour vous. Cette liberté est le but, mais elle n'est pas gratuite.

### Les Server Components

Je n'en utilise aucun ici, et ils ne me manquent pas sur un site dont le contenu tient en quatre fichiers markdown. Sur une application avec une vraie couche de données, le calcul change.

## Ce que je n'avais pas prévu de gagner

La vraie surprise, c'est tout ce que la migration m'a appris sur ce qui relevait de la magie auparavant. Les polices, par exemple : `next/font` gérait le sous-ensemblement, le préchargement et la politique `font-display`. Écrire ces règles `@font-face` moi-même m'a pris vingt minutes, et je sais maintenant exactement ce que le navigateur en fait.

Pareil pour le pipeline markdown. Dans la version Next.js, le blog n'existait pas encore ; quand je l'ai construit ici, j'ai fait en sorte que les articles soient compilés au build, par un petit plugin Vite :

```ts
export function markdown(options: { defaultLocale: string }): Plugin {
	return {
		name: "portfolio:markdown",
		enforce: "pre",
		async transform(_code, id) {
			if (!id.endsWith(".md")) return null;
			// frontmatter, marked, shiki, sanitize — tout au build
		},
	};
}
```

Cinquante lignes, aucun parseur markdown dans le bundle client, et une coloration syntaxique qui ne coûte rien au lecteur. Je n'aurais jamais écrit ça si un framework m'avait proposé une option `mdx`.

## Est-ce que je recommencerais

Pour ce site, oui. Pour un projet client avec une échéance, très probablement pas — Next.js sur Vercel reste le chemin le plus court entre une idée et une URL, et ce que j'ai abandonné est précisément ce que ce chemin vous offre.

La réécriture valait le coup parce que je voulais comprendre la mécanique, pas parce que la mécanique me gênait.
