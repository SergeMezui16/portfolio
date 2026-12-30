import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const serviceContent = {
	key: "service",
	content: {
		title: t({ en: "My Services", fr: "Mes services", zh: "我的服务" }),
		question: t({
			en: "How can you help me?",
			fr: "Comment pouvez-vous m'aider ?",
			zh: "你能帮我做什么？",
		}),
		description: t({
			en: "I'm a young student with a passion for computer science, more specifically web development. I develop solutions that solve problems for people all over the world and simplify their everyday life experience through the internet. I like movies, video games and running.",
			fr: "Je suis un jeune étudiant passionné par l'informatique et plus particulièrement par le développement web. Je développe des solutions qui permettent de résoudre des problèmes pour les gens du monde entier et de simplifier leur vie quotidienne grâce à l'internet. J'aime les films, les jeux vidéo et la course à pied.",
			zh: "我是一名热爱计算机的学生，尤其专注于网页开发。我做的是能真正解决问题的方案，让世界各地的人在网上把日常事情办得更顺一点。平时我看电影、打游戏、跑步。",
		}),
		services: {
			design: {
				title: t({
					en: "Personalized website design",
					fr: "Conception d'un site web personnalisé",
					zh: "定制网站设计",
				}),
				description: t({
					en: "Get your own customized sites like this one to make a name for yourself on the web market.",
					fr: "Créez vos propres sites personnalisés comme celui-ci pour vous faire un nom sur le marché du web.",
					zh: "做一个像这样的专属网站，让别人在网上记住你。",
				}),
			},
			website: {
				title: t({
					en: "Web App Design",
					fr: "Conception d'applications web",
					zh: "网页应用开发",
				}),
				description: t({
					en: "Let us create web applications to make everyday tasks easier.",
					fr: "Créons des applications web pour faciliter les tâches quotidiennes.",
					zh: "把每天重复的事情交给一个网页应用去做。",
				}),
			},
			api: {
				title: t({ en: "REST API design", fr: "Conception d'API REST", zh: "REST API 设计" }),
				description: t({
					en: "Have your APIs designed to enable you to centralize the business logic of your projects and manage your databases.",
					fr: "Faites concevoir vos API pour vous permettre de centraliser la logique commerciale de vos projets et de gérer vos bases de données.",
					zh: "把业务逻辑收拢到一套 API 里，数据库也一并管好。",
				}),
			},
			site: {
				title: t({ en: "Site design", fr: "Conception de maquettes", zh: "原型设计" }),
				description: t({
					en: "Visualize the final result of your web sites or applications through simple, interactive mock-ups.",
					fr: "Visualisez le résultat final de vos sites web ou applications grâce à des maquettes simples et interactives.",
					zh: "用一个能点的原型，先看清楚网站或应用做出来会是什么样。",
				}),
			},
			showcase: {
				title: t({
					en: "Creation of a showcase site",
					fr: "Création de site vitrine",
					zh: "企业展示站搭建",
				}),
				description: t({
					en: "Have a showcase site created to enable you to present your products, achievements, etc. to everyone.",
					fr: "Faites créer un site vitrine qui vous permettra de présenter à tous vos produits, réalisations, etc.",
					zh: "一个展示站，把你的产品和成果摆出来给所有人看。",
				}),
			},
			team: {
				title: t({
					en: "Working in a project development team",
					fr: "Travailler au sein d'une équipe de développement de projets",
					zh: "加入你的开发团队",
				}),
				description: t({
					en: "Invite me to a web development project.",
					fr: "Invitez-moi à participer à un projet de développement web.",
					zh: "有网页开发的项目，可以叫上我。",
				}),
			},
		},
	},
} satisfies Dictionary;

export default serviceContent;
