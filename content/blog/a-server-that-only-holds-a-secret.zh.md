---
title: "一台只负责保管一个密钥的服务器"
date: 2026-12-09
excerpt: "SpotyStats 读你的 Spotify 收听记录，再把它画回给你。它是一个浏览器应用，除了十一行 Express，而那几行存在，只因为有一个字符串不能待在打包产物里。"
tags: [react, tanstack, api]
locale: zh
---

SpotyStats 用 Spotify 帮你登录，然后告诉你你真正在听什么：三个时间段里的热门单曲和艺人、播放队列，还有此刻正在放的那首和它的进度条。

我本来想让它是个静态站点。它几乎就是。

## 唯一不能是静态的那件事

Spotify 的授权码流程要你把 code 和 client secret 一起 POST 出去换 token。问题在那个 secret。Vite 打包产物里的一切都是公开的，`import.meta.env` 也不例外，而公开产物里的 client secret，就是别人现在也有的 client secret。

所以有一台服务器。它只做一件事：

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

就这个，外加刷新用的同样一份。两条路由。其余的一切，每一首歌、每一个艺人、每一次播放状态，都是从浏览器带着 access token 直接去找 Spotify。

这个切法我比预想中更喜欢。这台服务器没有数据库、没有会话、没有用户表，除了它被造出来守的那一个密钥之外没有什么可泄漏。它挂掉的时候，坏掉的只有登录。

## 浏览器那边做什么

Access token 待在内存里，随标签页一起消失。Refresh token 放进 `localStorage`，这是诚实的那笔交换：`localStorage` 里的 refresh token，任何跑到这个页面上的脚本都能拿到，而另一条路是每次刷新都请用户重新登录一遍。

其余的都交给 TanStack Query：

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

两边都是十秒。`refetchInterval` 让播放器在你盯着它的时候保持诚实；`staleTime` 让一次标签页切换不去触发一个本来就要由定时器发出的请求。把这两个数字调到一致，就是这个应用不再闪烁的主要原因。

排行榜那几个列表根本没有定时器。你过去半年最常听的艺人，不会在你读它的时候变。

## 我会换种做法的部分

我申请了十六个权限。

```ts
const SCOPES = [
	"user-top-read",
	"user-read-playback-state",
	"user-modify-playback-state",
	"playlist-modify-public",
	"user-library-modify",
	"user-follow-modify",
	// 还有十个
];
```

其中有些是给还躺在 `TODO.md` 里的功能用的。`playlist-modify-public`、`user-library-modify` 和 `user-follow-modify` 都是写权限，而这个应用目前什么都不写。

Spotify 会把这份清单摆在授权页上给用户看。一个统计工具开口要修改你音乐库的权限，就是一个仔细的人会拒绝的统计工具。我把将来可能想要的全要了一遍，而这正是你失去那些会读授权页的人的方式。

正确的做法是只要 `user-top-read` 和 `user-read-playback-state`，其余的等功能真做出来那天再要。Spotify 允许重新授权。我写那份清单的时候不知道，等我知道的时候它已经能跑了，我就留着了。

## 现在的状态

在线，跑在 Render 的一个容器里。`TODO.md` 里的下一件事是把你的排行榜存成一个自动命名的播放列表，那个功能才终于配得上其中一个写权限。
