import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const skillContent = {
	key: "skill",
	content: {
		title: t({ en: "My Skills", fr: "Mes Compétences", zh: "我的技能" }),
		question: t({
			en: "What do you know?",
			fr: "Qu'est-ce que vous savez faire ?",
			zh: "你会做什么？",
		}),
		description: t({
			en: "Backend is where I am strongest and where I started. The rest grew out of shipping whole projects rather than pieces of them.",
			fr: "Le back-end est là où je suis le plus solide et là où j'ai commencé. Le reste est venu en livrant des projets entiers plutôt que des morceaux.",
			zh: "后端是我最拿手、也是我起步的地方。其余的本事，是在交付整个项目而不是其中某一块的过程中长出来的。",
		}),
		techno: t({ en: "Technos", fr: "Technos", zh: "技术栈" }),
		skills: {
			architecture: {
				title: t({ en: "Architecture", fr: "Architecture", zh: "架构" }),
				description: t({
					en: "Bounded contexts, CQRS, a dependency rule a tool enforces rather than a habit. I decide where the seams go and what two parts of a system are allowed to say to each other, deployment included.",
					fr: "Contextes délimités, CQRS, une règle de dépendance tenue par un outil et non par une habitude. Je décide où passent les coutures et ce que deux parties d'un système ont le droit de se dire, déploiement compris.",
					zh: "限界上下文、CQRS，以及一条由工具而不是由习惯来执行的依赖规则。接缝走在哪里、系统的两部分之间允许说什么话，由我来定，部署也算在内。",
				}),
			},
			backend: {
				title: t({ en: "Backend", fr: "Back-end", zh: "后端" }),
				description: t({
					en: "APIs, data models, authentication, migrations, everything that has to still be right after a year of changes. PHP is my first language and Node is the one I reach for next.",
					fr: "API, modèles de données, authentification, migrations, tout ce qui doit encore être juste après un an de changements. PHP est ma première langue, Node celle que je prends ensuite.",
					zh: "API、数据模型、认证、迁移，这些改了一年之后还必须是对的东西。PHP 是我的第一语言，接下来我会选 Node。",
				}),
			},
			frontend: {
				title: t({ en: "Frontend", fr: "Front-end", zh: "前端" }),
				description: t({
					en: "Single page applications in React, mobile ones in React Native, and server-rendered pages straight from PHP when a project does not need more than that.",
					fr: "Applications monopages en React, mobiles en React Native, et pages rendues côté serveur directement en PHP quand un projet n'a pas besoin de plus.",
					zh: "用 React 做单页应用，用 React Native 做移动端，项目用不上更多时就直接用 PHP 做服务端渲染的页面。",
				}),
			},
			analysis: {
				title: t({ en: "Analysis", fr: "Analyse", zh: "分析" }),
				description: t({
					en: "Reading a business before writing code for it: what the words mean to the people who use them, which rules are real and which are habit, and what the shortest solution actually is.",
					fr: "Lire un métier avant d'écrire du code pour lui : ce que les mots veulent dire pour ceux qui les emploient, quelles règles sont réelles et lesquelles sont une habitude, et quelle est vraiment la solution la plus courte.",
					zh: "在为一门业务写代码之前先把它读懂：那些词对使用它们的人意味着什么，哪些规则是真的、哪些只是习惯，以及最短的那条解法到底是什么。",
				}),
			},
			others: {
				title: t({ en: "Others", fr: "Autres", zh: "其他" }),
				description: t({
					en: "AI in the places it earns its keep, containers, CI, and the tooling around a repository that keeps a team from having to agree by hand.",
					fr: "L'IA là où elle paie sa place, les conteneurs, la CI, et l'outillage autour d'un dépôt qui évite à une équipe de devoir se mettre d'accord à la main.",
					zh: "在真正值回成本的地方用 AI，再加上容器、CI，以及仓库周边那套让团队不必靠手工达成一致的工具。",
				}),
			},
		},
	},
} satisfies Dictionary;

export default skillContent;
