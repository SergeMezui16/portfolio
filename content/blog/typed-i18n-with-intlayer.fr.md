---
title: Des traductions que le compilateur vérifie
date: 2026-10-02
excerpt: Une clé de traduction manquante devrait être une erreur de build, pas une chaîne qui s'affiche en production. Comment intlayer et un segment de route optionnel ont donné deux langues à ce site sans une seule surprise à l'exécution.
tags: [i18n, react, typescript]
locale: fr
---

Toutes les bibliothèques d'i18n que j'avais utilisées jusque-là partageaient le même mode de défaillance : vous renommez une clé, le vérificateur de types ne dit rien, et trois semaines plus tard un visiteur voit `nav.contct` affiché tel quel sur une page que vous n'avez pas ouverte depuis.

C'est le problème que je voulais régler avant tout le reste sur ce site.

## Des dictionnaires qui sont des fichiers source

Avec intlayer, un dictionnaire est un module TypeScript qui satisfait un type. Pas de JSON, pas de chemin de clé écrit sous forme de chaîne, pas d'étape de génération de code qu'on peut oublier de lancer :

```ts
import { type Dictionary, t } from "intlayer";

const blogContent = {
	key: "blog",
	content: {
		title: t({ en: "Blog", fr: "Blog" }),
		readingTime: t({
			en: "{{minutes}} min read",
			fr: "{{minutes}} min de lecture",
		}),
	},
} satisfies Dictionary;

export default blogContent;
```

Un composant le lit par un hook, et la forme de ce qui revient est inférée du fichier ci-dessus :

```tsx
const content = useIntlayer("blog");
// content.title est un IntlayerNode, pas `any`, pas `string | undefined`
```

Renommez `readingTime` et tous les points d'appel passent au rouge. C'est toute la fonctionnalité, et c'est celle qui compte.

### Ce à quoi il faut s'habituer

`useIntlayer` renvoie un `IntlayerNode`, pas une `string`. Ça s'affiche parfaitement dans du JSX, mais le passer à quelque chose qui attend une chaîne — un attribut `title`, un `aria-label` — demande une conversion explicite. J'ai passé une heure à ne pas comprendre pourquoi, avant d'accepter que c'est le prix du nœud qui transporte ses propres métadonnées d'édition.

## Un seul arbre de routes, deux langues

La seconde moitié du problème, c'est l'URL. Je voulais `/blog` pour l'anglais et `/fr/blog` pour le français — pas `/en/blog`, parce que les URLs anglaises étaient déjà indexées et que les casser par souci de symétrie aurait été de la coquetterie.

Le segment de chemin optionnel de TanStack Router fait exactement ça :

```
src/routes/
└── {-$locale}/
    ├── route.tsx          layout, fournit la locale
    ├── index.tsx          /        et /fr
    └── blog/
        ├── index.tsx      /blog    et /fr/blog
        └── $slug.tsx      /blog/x  et /fr/blog/x
```

Le segment `{-$locale}` est présent ou absent, et le paramètre vaut `string | undefined` dans les deux cas. Une fonction transforme ça en quelque chose sur quoi le reste de l'application peut s'appuyer :

```ts
export function resolveLocale(param: string | undefined): Locale {
	return isLocale(param) ? param : DEFAULT_LOCALE;
}
```

Six lignes, cinq tests, et plus aucun gestionnaire de route dans la base de code n'a à y repenser.

## Ce que je me dirais au départ

Gardez la liste des locales à un seul endroit et écrivez un test qui échoue quand elle diverge. La mienne est un simple tableau posé à côté de `resolveLocale`, délibérément libre de tout import d'intlayer pour pouvoir tourner dans un gestionnaire de sitemap comme dans un test unitaire sans traîner le runtime i18n derrière elle :

```ts
it("says what intlayer.config.ts says", () => {
	expect([...LOCALES]).toEqual(intlayerConfig.internationalization?.locales);
});
```

C'est un petit test idiot. C'est aussi celui qui rattrapera le jour où j'ajouterai le mandarin à la configuration en oubliant les six autres endroits.
