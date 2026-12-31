import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const projectContent = {
	key: "project",
	content: {
		title: t({ en: "My Projects", fr: "Mes Projets", zh: "我的项目" }),
		question: t({
			en: "What have you already done?",
			fr: "Qu'avez-vous déjà fait ?",
			zh: "你做过什么？",
		}),
		visit: t({ en: "Visit", fr: "Visiter", zh: "访问" }),
		source: t({ en: "Source", fr: "Code source", zh: "源码" }),
		more: t({ en: "Read more", fr: "En savoir plus", zh: "了解更多" }),
		article: t({ en: "Read the article", fr: "Lire l'article", zh: "阅读文章" }),
		close: t({ en: "Close", fr: "Fermer", zh: "关闭" }),
		rest: t({
			en: "Others are under contract and I cannot show them here.",
			fr: "D'autres sont sous contrat et je ne peux pas les montrer ici.",
			zh: "还有一些受合同约束，没法在这里展示。",
		}),
		status: {
			live: t({ en: "Online", fr: "En ligne", zh: "已上线" }),
			building: t({ en: "In development", fr: "En développement", zh: "开发中" }),
			paused: t({ en: "Paused", fr: "En pause", zh: "已暂停" }),
			left: t({ en: "I left the project", fr: "J'ai quitté le projet", zh: "我已离开这个项目" }),
			private: t({ en: "Private", fr: "Privé", zh: "非公开" }),
		},
		projects: {
			akomaserver: {
				name: t({ en: "Akoma Server", fr: "Akoma Server", zh: "Akoma Server" }),
				summary: t({
					en: "The ERP that runs Alphoncine, from production to payroll.",
					fr: "L'ERP qui fait tourner Alphoncine, de la production à la paie.",
					zh: "支撑 Alphoncine 日常运转的 ERP，从生产一直管到工资。",
				}),
				description: t({
					en: "A production management platform for a water company with agencies, factories and depots. Finance, fleet, human resources, inventory, payroll, production and sales each live in their own bounded context, with a dependency rule a tool enforces instead of a convention. I rewrote it this year out of a single Symfony monolith, and I lead the team that works on it. The repository is private.",
					fr: "Une plateforme de gestion de production pour une entreprise d'eau avec des agences, des usines et des dépôts. Finance, flotte, ressources humaines, stock, paie, production et ventes vivent chacun dans leur contexte délimité, avec une règle de dépendance tenue par un outil plutôt que par une convention. Je l'ai réécrite cette année à partir d'un monolithe Symfony unique, et je dirige l'équipe qui travaille dessus. Le dépôt est privé.",
					zh: "一家供水公司的生产管理平台，下面有代理点、工厂和仓库。财务、车队、人力资源、库存、工资、生产和销售各自待在自己的限界上下文里，依赖规则由工具执行，而不是靠一条约定。今年我把它从一个 Symfony 单体里重写了出来，现在带着团队继续做。仓库不公开。",
				}),
			},
			blog: {
				name: t({ en: "SergeMezui.dev", fr: "SergeMezui.dev", zh: "SergeMezui.dev" }),
				summary: t({
					en: "The portfolio and the blog you are reading, in three languages.",
					fr: "Le portfolio et le blog que vous lisez, en trois langues.",
					zh: "你正在看的作品集和博客，三种语言。",
				}),
				description: t({
					en: "A TanStack Start application with no backend. The articles are markdown files compiled at build time, so no parser and no syntax highlighter ever reaches the browser. English, French and Mandarin share one route tree through an optional path segment, which keeps the English URLs unprefixed because they were already indexed. The sitemap and both feeds are generated from the same list of posts.",
					fr: "Une application TanStack Start sans backend. Les articles sont des fichiers markdown compilés au build, donc aucun parseur ni colorateur syntaxique n'atteint le navigateur. L'anglais, le français et le mandarin partagent un seul arbre de routes via un segment optionnel, ce qui garde les URL anglaises sans préfixe puisqu'elles étaient déjà indexées. Le sitemap et les deux flux sortent de la même liste d'articles.",
					zh: "一个没有后端的 TanStack Start 应用。文章是构建时就编译好的 markdown 文件，所以解析器和语法高亮都不会发到浏览器。英语、法语和普通话共用一棵路由树，靠的是一个可选路径段，英文 URL 因此保持无前缀，因为它们早就被索引了。站点地图和两个订阅源都从同一份文章清单生成。",
				}),
			},
			spotystats: {
				name: t({ en: "SpotyStats", fr: "SpotyStats", zh: "SpotyStats" }),
				summary: t({
					en: "Your Spotify listening, read back to you as charts.",
					fr: "Votre écoute Spotify, relue sous forme de graphiques.",
					zh: "把你的 Spotify 收听记录，用图表讲给你听。",
				}),
				description: t({
					en: "Log in with Spotify and see what you actually listen to: top tracks and artists over three windows, the queue, and what is playing right now with its progress bar. Built on the official Web API SDK with TanStack Query holding the cache, so moving between the tabs costs no round trip. The charts are Recharts.",
					fr: "Connectez-vous avec Spotify et voyez ce que vous écoutez vraiment : titres et artistes les plus joués sur trois périodes, la file d'attente, et ce qui passe en ce moment avec sa barre de progression. Construit sur le SDK officiel de la Web API, avec TanStack Query qui tient le cache, donc passer d'un onglet à l'autre ne coûte aucun aller-retour. Les graphiques sont en Recharts.",
					zh: "用 Spotify 登录，看看你真正在听什么：三个时间段里的热门单曲和艺人、播放队列，还有此刻正在放的那首和它的进度条。基于官方 Web API SDK，缓存交给 TanStack Query，所以在几个标签页之间切换不用再发请求。图表用的是 Recharts。",
				}),
			},
			djambo: {
				name: t({ en: "Djambo", fr: "Djambo", zh: "Djambo" }),
				summary: t({
					en: "Draws players at random and makes up the teams.",
					fr: "Tire les joueurs au hasard et compose les équipes.",
					zh: "随机抽人，顺手把队伍也分好。",
				}),
				description: t({
					en: "Type in the names, pick how many teams you want, and it does the draw. Everyone gets a generated avatar so the result is readable at a glance rather than being a list of strings. A small Next.js application, translated, and the sort of thing that settles an argument in ten seconds before a match.",
					fr: "On tape les noms, on choisit le nombre d'équipes, et il fait le tirage. Chacun reçoit un avatar généré, pour que le résultat se lise d'un coup d'œil au lieu d'être une liste de chaînes. Une petite application Next.js, traduite, du genre à régler une dispute en dix secondes avant un match.",
					zh: "把名字敲进去，选好要分几队，它就开始抽。每个人都会拿到一个自动生成的头像，结果一眼就能看懂，而不是一串字符串。一个小小的 Next.js 应用，做了多语言，赛前十秒钟就能平息一场争论。",
				}),
			},
			hapwn: {
				name: t({ en: "Hapwn", fr: "Hapwn", zh: "Hapwn" }),
				summary: t({
					en: "An authentication front end for an API Platform backend.",
					fr: "Un front d'authentification pour un backend API Platform.",
					zh: "给 API Platform 后端配的一套登录前端。",
				}),
				description: t({
					en: "Taking the sign-in, the session and the protected area off an API Platform backend and putting them in a Next.js application with Auth.js, so the backend only has to answer for its data. Credentials are validated with Zod on both sides of the call. Still in development.",
					fr: "Sortir la connexion, la session et la zone protégée d'un backend API Platform pour les mettre dans une application Next.js avec Auth.js, afin que le backend n'ait plus à répondre que de ses données. Les identifiants sont validés avec Zod des deux côtés de l'appel. Toujours en développement.",
					zh: "把登录、会话和受保护区域从 API Platform 后端里挪出来，放进一个用 Auth.js 的 Next.js 应用，让后端只需要对自己的数据负责。凭据在调用的两端都用 Zod 校验。还在开发中。",
				}),
			},
			removebg: {
				name: t({ en: "remove-bg", fr: "remove-bg", zh: "remove-bg" }),
				summary: t({
					en: "Cuts the background out of a photo without uploading it.",
					fr: "Détoure une photo sans jamais l'envoyer.",
					zh: "给照片去背景，而且不用上传。",
				}),
				description: t({
					en: "The model runs in the browser, so the image never leaves the machine and there is no server to pay for. Drop a photo in, get it back with a transparent background. The interesting part was keeping the page responsive while the model works, which is what the whole hook is about.",
					fr: "Le modèle tourne dans le navigateur, donc l'image ne quitte jamais la machine et il n'y a pas de serveur à payer. On dépose une photo, on la récupère avec un fond transparent. La partie intéressante était de garder la page réactive pendant que le modèle travaille, et c'est tout l'objet du hook.",
					zh: "模型在浏览器里跑，图片不会离开这台机器，也就没有服务器账单。拖一张照片进去，拿回来的那张背景是透明的。有意思的地方在于模型干活时怎么让页面还能动，整个 hook 就是为这件事写的。",
				}),
			},
			transitup: {
				name: t({ en: "Transit'Up", fr: "Transit'Up", zh: "Transit'Up" }),
				summary: t({
					en: "A SaaS platform to quote and track parcels across borders.",
					fr: "Une plateforme SaaS pour coter et suivre des colis à l'international.",
					zh: "一个跨境包裹报价和跟踪的 SaaS 平台。",
				}),
				description: t({
					en: "Quoting, shipping and following parcels between countries, with the agents, the rates and the paperwork that go with it. A Symfony and Twig application where I worked on the business side of the rules rather than the screens. I have since resigned from the project; it belongs to the company and keeps going without me.",
					fr: "Coter, expédier et suivre des colis entre pays, avec les agents, les tarifs et la paperasse qui vont avec. Une application Symfony et Twig où j'ai travaillé sur le métier des règles plutôt que sur les écrans. J'ai depuis démissionné du projet ; il appartient à l'entreprise et continue sans moi.",
					zh: "在国与国之间报价、发货和跟踪包裹，连带那些代理、费率和单据。一个 Symfony 加 Twig 的应用，我做的是规则的业务那一侧，不是界面。后来我从这个项目辞职了，它属于那家公司，没有我也在继续。",
				}),
			},
			spacecoder: {
				name: t({ en: "SpaceCoder", fr: "SpaceCoder", zh: "SpaceCoder" }),
				summary: t({
					en: "My first site, and the one I learned the backend on.",
					fr: "Mon premier site, et celui sur lequel j'ai appris le back-end.",
					zh: "我的第一个站点，后端就是在它上面学会的。",
				}),
				description: t({
					en: "A place to share tips and tools for getting comfortable with digital work. I wrote the authentication, the admin and the API by hand in PHP, before I knew what a framework spares you. It is closed for now and the code is still up, because it is the honest record of where I started.",
					fr: "Un endroit pour partager des conseils et des outils pour s'approprier le numérique. J'y ai écrit l'authentification, l'admin et l'API à la main en PHP, avant de savoir ce qu'un framework vous épargne. Il est fermé pour le moment et le code reste en ligne, parce qu'il dit honnêtement d'où je pars.",
					zh: "一个分享数字工具使用心得的地方。认证、后台和 API 都是我用 PHP 一行行手写的，那时我还不知道框架能替你省掉什么。现在它关着，代码还留在线上，因为那是我起点的诚实记录。",
				}),
			},
		},
	},
} satisfies Dictionary;

export default projectContent;
