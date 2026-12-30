import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const skillContent = {
	key: "skill",
	content: {
		title: t({ en: "My Skills", fr: "Mes Compétences", zh: "我的技能" }),
		question: t({
			en: "What do you know?",
			fr: "Qu'est-ce que vous en savez faire ?",
			zh: "你会做什么？",
		}),
		description: t({
			en: "I'm an autonomous, creative and professional developer. Passionate about backend work (database administration, API design, server administration...) I can also take on front-end tasks (web integration, ...) or model building.",
			fr: "Je suis un développeur autonome, créatif et professionnel. Passionné par le travail back-end (administration de bases de données, conception d'API, administration de serveurs...), je peux également prendre en charge des tâches front-end (intégration web, ...) ou la construction de modèles.",
			zh: "我独立、有想法，做事按专业标准来。后端是我的主场：数据库管理、API 设计、服务器运维。前端的活我也接，页面集成、建模都做。",
		}),
		techno: t({ en: "Technos", fr: "Technos", zh: "技术栈" }),
		skills: {
			design: {
				title: t({ en: "Design", fr: "Design", zh: "设计" }),
				description: t({
					en: "I make interactive website mock-ups to visualize how the final websites will look.",
					fr: "Je réalise des maquettes interactives de sites web pour visualiser l'aspect des sites finaux.",
					zh: "我做可交互的网站原型，让你提前看到成品长什么样。",
				}),
			},
			backend: {
				title: t({ en: "Backend", fr: "Back-end", zh: "后端" }),
				description: t({
					en: "I build APIs and websites with back-end technologies and/or create databases, authentication systems and server-side applications.",
					fr: "Je construis des API et des sites web avec des technologies back-end et/ou je crée des bases de données, des systèmes d'authentification et des applications côté serveur.",
					zh: "我用后端技术搭建 API 和网站，也负责数据库、认证系统和服务端应用。",
				}),
			},
			frontend: {
				title: t({ en: "Frontend", fr: "Front-end", zh: "前端" }),
				description: t({
					en: "I set up SPA (Single Page Application) type applications or fast, interactive applications.",
					fr: "Je crée des applications de type SPA (Single Page Application) ou des applications rapides et interactives.",
					zh: "我做单页应用，以及响应快、交互强的网页应用。",
				}),
			},
			others: {
				title: t({ en: "Others", fr: "Autres", zh: "其他" }),
				description: t({
					en: "I also know how to use tools that help me do my job better. I use technologies common to several types of project to adapt to standards.",
					fr: "Je sais aussi utiliser des outils qui m'aident à mieux faire mon travail. J'utilise des technologies communes à plusieurs types de projets pour m'adapter aux normes.",
					zh: "我也熟悉各种提升效率的工具，选用跨项目通用的技术，以便贴近行业规范。",
				}),
			},
		},
	},
} satisfies Dictionary;

export default skillContent;
