---
title: Des traductions que le compilateur vérifie
date: 2026-10-02
excerpt: Renommer une clé de traduction devrait casser le build, pas s'afficher en toutes lettres sur une page que personne n'a ouverte depuis un mois. Comment intlayer et un segment de route optionnel donnent ses langues à ce site.
tags: [i18n, react, typescript]
locale: fr
---

Toutes les bibliothèques d'i18n que j'avais utilisées avant partageaient le même défaut. Vous renommez une clé, le vérificateur de types ne dit rien, et trois semaines plus tard un visiteur lit `nav.contct` sur une page que vous n'avez pas rouverte depuis.

C'est le problème que je voulais régler avant tout le reste sur ce site.

## Les dictionnaires sont des fichiers source

Avec intlayer, un dictionnaire est un module TypeScript qui satisfait un type. Pas de JSON, pas de chemin de clé écrit en chaîne de caractères, pas d'étape de génération à oublier :

```ts
import { type Dictionary, t } from "intlayer";

const blogContent = {
	key: "blog",
	content: {
		title: t({ en: "Blog", fr: "Blog" }),
		readingTime: t({
			en: "min read",
			fr: "min de lecture",
		}),
	},
} satisfies Dictionary;

export default blogContent;
```

Un composant le lit par un hook, et la forme de ce qui revient est inférée depuis le fichier ci-dessus :

```tsx
const content = useIntlayer("blog");
// content.title est un IntlayerNode, pas `any`, pas `string | undefined`
```

Renommez `readingTime` et tous les points d'appel passent au rouge.

### Ce à quoi il faut s'habituer

`useIntlayer` renvoie un `IntlayerNode`, pas une `string`. Ça s'affiche très bien dans du JSX. Le passer à quelque chose qui attend une chaîne, un attribut `title` ou un `aria-label`, demande un `.value` explicite. J'ai passé une heure à ne pas comprendre pourquoi, avant d'accepter que c'est le prix du nœud qui transporte ses propres métadonnées d'édition.

Guettez-le au moment où vous construisez un tableau de données simples à partir d'entrées de dictionnaire. C'est là que ça mord, et le message d'erreur désigne le tableau, pas le hook.

## Un seul arbre de routes, plusieurs langues

La seconde moitié du problème, c'est l'URL. Je voulais `/blog` pour l'anglais et `/fr/blog` pour le français, pas `/en/blog` : les URLs anglaises étaient déjà indexées, et les casser pour que l'ensemble paraisse symétrique n'apporte rien.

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

Le segment `{-$locale}` est présent ou absent, et le paramètre vaut `string | undefined` dans les deux cas. Une fonction transforme ça en quelque chose sur quoi le reste de l'application peut compter :

```ts
export function resolveLocale(param: string | undefined): Locale {
	return isLocale(param) ? param : DEFAULT_LOCALE;
}
```

Trois lignes, et plus aucun gestionnaire de route n'a à y penser.

Un piège vient avec le segment optionnel. Si rien ne vérifie la valeur, `/n-importe-quoi` correspond et la page d'accueil est servie sous une infinité d'URLs. La route de layout lève un 404 avant que le loader ne tourne :

```ts
beforeLoad: ({ params }) => {
	if (params.locale !== undefined && !isLocale(params.locale)) throw notFound();
},
```

## Ce que je me dirais au départ

Gardez la liste des langues à un seul endroit et écrivez un test qui échoue quand elle dérive. La mienne est un simple tableau posé à côté de `resolveLocale`, sans aucun import d'intlayer, pour tourner dans le gestionnaire de sitemap comme dans un test unitaire sans traîner le runtime d'i18n derrière :

```ts
it("dit ce que dit intlayer.config.ts", () => {
	expect([...LOCALES]).toEqual(intlayerConfig.internationalization?.locales);
});
```

Quatre lignes. C'est celui qui échouera le jour où j'ajouterai une langue à la configuration en oubliant les six autres endroits qui doivent suivre.
