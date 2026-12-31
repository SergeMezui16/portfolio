import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const appContent = {
	content: {
		languages: {
			label: t({
				en: "Change language",
				fr: "Changer de langue",
				zh: "切换语言",
			}),
		},
		links: {
			home: t({
				en: "Home",
				fr: "Accueil",
				zh: "首页",
			}),
			service: t({
				en: "Service",
				fr: "Service",
				zh: "服务",
			}),
			blog: t({
				en: "Blog",
				fr: "Blog",
				zh: "博客",
			}),
			skill: t({
				en: "Skill",
				fr: "Compétence",
				zh: "技能",
			}),
			contact: t({
				en: "Contact",
				fr: "Contact",
				zh: "联系",
			}),
			project: t({
				en: "Project",
				fr: "Projet",
				zh: "项目",
			}),
			cv: t({
				en: "Resume",
				fr: "CV",
				zh: "简历",
			}),
		},
		social: {
			label: t({
				en: "Where to find me",
				fr: "Où me trouver",
				zh: "在哪找到我",
			}),
			copied: t({ en: "Copied", fr: "Copié", zh: "已复制" }),
		},
		footer: {
			powered: t({
				en: "Powered By",
				fr: "Propulsé par",
				zh: "技术支持",
			}),
		},
		theme: {
			label: t({
				en: "Change theme",
				fr: "Changer de thème",
				zh: "切换主题",
			}),
			light: t({
				en: "Light",
				fr: "Clair",
				zh: "浅色",
			}),
			dark: t({
				en: "Dark",
				fr: "Sombre",
				zh: "深色",
			}),
			system: t({
				en: "System",
				fr: "Système",
				zh: "跟随系统",
			}),
		},
		notFound: {
			title: t({
				en: "Page not found",
				fr: "Page introuvable",
				zh: "页面不存在",
			}),
			description: t({
				en: "This address does not lead anywhere. It may have moved, or never existed.",
				fr: "Cette adresse ne mène nulle part. Elle a peut-être changé, ou n'a jamais existé.",
				zh: "这个地址没有指向任何页面。它可能已经搬家，也可能从未存在过。",
			}),
			home: t({
				en: "Back to home",
				fr: "Retour à l'accueil",
				zh: "返回首页",
			}),
			blog: t({
				en: "Read the blog",
				fr: "Lire le blog",
				zh: "阅读博客",
			}),
		},
		meta: {
			title: t({
				en: "Serge Mezui, Web Developer.",
				fr: "Serge Mezui, Développeur Web.",
				zh: "Serge Mezui，网页开发者。",
			}),
			description: t({
				en: "I'm a young student with a passion for computer science, more specifically web development. I develop solutions that solve problems for people all over the world and simplify their everyday life experience through the internet. I like movies, video games and running.",
				fr: "Je suis un jeune étudiant passionné par l'informatique et plus particulièrement par le développement web. Je développe des solutions qui permettent de résoudre des problèmes pour les gens du monde entier et de simplifier leur vie quotidienne grâce à l'internet. J'aime les films, les jeux vidéo et la course à pied.",
				zh: "我是一名热爱计算机的学生，尤其专注于网页开发。我做的是能真正解决问题的方案，让世界各地的人在网上把日常事情办得更顺一点。平时我看电影、打游戏、跑步。",
			}),
		},
	},
	key: "app",
} satisfies Dictionary;

export default appContent;
