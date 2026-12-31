---
title: "Un serveur dont le seul travail est de garder un secret"
date: 2026-12-09
excerpt: "SpotyStats lit votre écoute Spotify et vous la redessine. C'est une application navigateur, sauf onze lignes d'Express qui existent parce qu'une chaîne ne peut pas se trouver dans le bundle."
tags: [react, tanstack, api]
locale: fr
---

SpotyStats vous connecte avec Spotify et vous montre ce que vous écoutez vraiment : titres et artistes les plus joués sur trois périodes, la file d'attente, et le morceau en cours avec sa barre de progression.

Je voulais que ce soit un site statique. Il l'est presque.

## La seule chose qui ne peut pas être statique

Le flux Spotify par code d'autorisation demande d'envoyer en POST le code et votre client secret pour obtenir un token. Le secret est le problème. Tout ce qui est dans un bundle Vite est public, `import.meta.env` compris, et un client secret dans un bundle public est un client secret que quelqu'un d'autre possède maintenant.

Il y a donc un serveur. Il fait une chose :

```js
app.post("/api/auth/callback", async (req, res) => {
	const code = req.body.code;
	if (!code) return res.status(400).json({ error: "Missing code" });

	const params = new URLSearchParams();
	params.append("grant_type", "authorization_code");
	params.append("code", code);
	params.append("redirect_uri", REDIRECT_URI);

	const response = await axios.post("https://accounts.spotify.com/api/token", params, {
		headers: {
			Authorization: `Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64")}`,
		},
	});

	res.json(response.data);
});
```

Ça, et la même forme à nouveau pour le rafraîchissement. Deux routes. Tout le reste, chaque titre, chaque artiste, chaque état de lecture, part du navigateur directement vers Spotify avec le token d'accès.

J'aime ce découpage plus que je ne l'attendais. Le serveur n'a pas de base de données, pas de session, pas de table utilisateurs, et rien à fuiter que l'unique secret pour lequel il a été construit. Quand il tombe, la seule chose qui casse est la connexion.

## Ce que fait le navigateur à la place

Le token d'accès vit en mémoire et meurt avec l'onglet. Le refresh token va dans `localStorage`, ce qui est l'arbitrage honnête : un refresh token dans `localStorage` est accessible à n'importe quel script qui arrive sur la page, et l'alternative est de redemander la connexion à chaque rechargement.

TanStack Query tient tout le reste :

```ts
export const useCurrentTrack = () => {
	const spotify = useSpotify();

	return useQuery({
		queryKey: ["currentTrack"],
		queryFn: async () => spotify.player.getPlaybackState(),
		staleTime: 1000 * 10,
		refetchInterval: 1000 * 10,
	});
};
```

Dix secondes des deux côtés. `refetchInterval` garde le lecteur honnête pendant que vous le regardez ; `staleTime` empêche un changement d'onglet de déclencher une requête que l'intervalle allait faire de toute façon. Mettre ces deux nombres d'accord, c'est l'essentiel de ce qui a fait cesser le scintillement.

Les listes du top n'ont aucun intervalle. Vos artistes les plus écoutés des six derniers mois ne changent pas pendant que vous les lisez.

## La partie que je ferais autrement

J'ai demandé seize scopes.

```ts
const SCOPES = [
	"user-top-read",
	"user-read-playback-state",
	"user-modify-playback-state",
	"playlist-modify-public",
	"user-library-modify",
	"user-follow-modify",
	// dix de plus
];
```

Certains concernent des fonctionnalités encore dans `TODO.md`. `playlist-modify-public`, `user-library-modify` et `user-follow-modify` sont des scopes en écriture, et l'application n'écrit rien pour l'instant.

Spotify montre cette liste à l'utilisateur sur l'écran de consentement. Un visualiseur de statistiques qui demande la permission de modifier votre bibliothèque est un visualiseur que quelqu'un d'attentif refuse. J'ai demandé tout ce que je pourrais vouloir un jour, et c'est comme ça qu'on perd les gens qui lisent l'écran.

Le correctif est de demander `user-top-read` et `user-read-playback-state`, et de demander le reste le jour où la fonctionnalité existe. Spotify permet de réautoriser. Je ne le savais pas en écrivant la liste, et quand je l'ai su ça marchait et j'ai laissé.

## Où ça en est

En ligne, dans un conteneur sur Render. La prochaine chose dans `TODO.md` est d'enregistrer votre top en playlist avec un nom généré, qui est la fonctionnalité qui justifiera enfin un de ces scopes en écriture.
