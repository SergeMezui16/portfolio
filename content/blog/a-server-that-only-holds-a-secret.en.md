---
title: "A Server Whose Only Job Is to Hold a Secret"
date: 2026-12-09
excerpt: "SpotyStats reads your Spotify listening and draws it back at you. It is a browser application, except for eleven lines of Express that exist because one string cannot be in the bundle."
tags: [react, tanstack, api]
locale: en
---

SpotyStats logs you in with Spotify and shows you what you actually listen to: top tracks and artists over three windows, the queue, and the song playing right now with its progress bar.

I wanted it to be a static site. It is almost one.

## The one thing that cannot be static

Spotify's authorization code flow asks you to POST the code and your client secret to get a token. The secret is the problem. Anything in a Vite bundle is public, `import.meta.env` included, and a client secret in a public bundle is a client secret somebody else now has.

So there is a server. It does one thing:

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

That, and the same shape again for refresh. Two routes. Everything else, every track, every artist, every playback state, goes from the browser straight to Spotify with the access token.

I like this split more than I expected to. The server has no database, no session, no user table, and nothing to leak but the one secret it was built to keep. When it falls over, the only thing that breaks is signing in.

## What the browser does instead

The access token lives in memory and dies with the tab. The refresh token goes to `localStorage`, which is the honest trade: a refresh token in `localStorage` is reachable by any script that gets onto the page, and the alternative is asking the user to sign in again every time they reload.

TanStack Query holds everything else:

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

Ten seconds on both. `refetchInterval` keeps the player honest while you are looking at it; `staleTime` stops a tab switch from firing a request that the interval was about to make anyway. Getting those two numbers to agree is most of what made the app stop flickering.

The top lists have no interval at all. Your top artists of the last six months do not change while you read them.

## The part I would do differently

I asked for sixteen scopes.

```ts
const SCOPES = [
	"user-top-read",
	"user-read-playback-state",
	"user-modify-playback-state",
	"playlist-modify-public",
	"user-library-modify",
	"user-follow-modify",
	// ten more
];
```

Some of them are for features that are still in `TODO.md`. `playlist-modify-public` and `user-library-modify` and `user-follow-modify` are write scopes, and the application does not write anything yet.

Spotify shows that list to the user on the consent screen. A stats viewer asking for permission to modify your library is a stats viewer a careful person declines. I asked for everything I might one day want, which is how you lose the people who read the screen.

The fix is to ask for `user-top-read` and `user-read-playback-state`, and to ask for the rest on the day the feature exists. Spotify lets you re-authorize. I did not know that when I wrote the list, and by the time I did it worked and I left it.

## Where it stands

Online, running in a container on Render. The next thing in `TODO.md` is saving your top tracks as a playlist with a generated name, which is the feature that finally earns one of those write scopes.
