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
			en: "Three ways to work with me. Most engagements start with the first and end up involving the other two.",
			fr: "Trois façons de travailler avec moi. La plupart des missions commencent par la première et finissent par toucher aux deux autres.",
			zh: "和我合作有三种方式。多数项目从第一种开始，做着做着就会用上另外两种。",
		}),
		services: {
			build: {
				title: t({
					en: "I build the application",
					fr: "Je construis l'application",
					zh: "我来把应用做出来",
				}),
				description: t({
					en: "Web applications, APIs and the sites around them, from the data model to what is deployed. I take a project from the first conversation to something in production, and I stay to maintain it.",
					fr: "Applications web, API et les sites autour, du modèle de données jusqu'à ce qui tourne en production. Je prends un projet de la première discussion à sa mise en ligne, et je reste pour le maintenir.",
					zh: "网页应用、API，以及它们外面那层站点，从数据模型一直做到上线的那套东西。我能把一个项目从第一次谈话带到生产环境，然后留下来维护它。",
				}),
			},
			lead: {
				title: t({
					en: "I lead the development team",
					fr: "Je dirige l'équipe de développement",
					zh: "我来带开发团队",
				}),
				description: t({
					en: "Splitting the work, reviewing it, setting the conventions a team can hold to, and being the one who answers when a decision has to be made. I have done it on a production platform with several business areas and a decade of accumulated rules.",
					fr: "Découper le travail, le relire, poser les conventions qu'une équipe peut tenir, et être celui qui répond quand il faut trancher. Je l'ai fait sur une plateforme en production avec plusieurs métiers et dix ans de règles accumulées.",
					zh: "拆活、做评审、定下团队守得住的规范，以及在需要拍板的时候站出来回答。我在一个有多个业务线、积了十年规则的生产平台上做过这件事。",
				}),
			},
			advise: {
				title: t({
					en: "I advise on what to build",
					fr: "Je conseille sur quoi construire",
					zh: "我来帮你判断该建什么",
				}),
				description: t({
					en: "Choosing a stack, deciding what to split and what to leave alone, reading an existing codebase and saying where it will hurt. Useful before the work starts, and useful when it has already gone wrong.",
					fr: "Choisir une stack, décider ce qu'on découpe et ce qu'on laisse tranquille, lire un code existant et dire où ça va faire mal. Utile avant de commencer, utile aussi quand c'est déjà parti de travers.",
					zh: "选技术栈，决定哪里该拆、哪里别动，读一遍现有代码然后指出以后会在哪儿疼。开工前有用，已经做歪了的时候也有用。",
				}),
			},
		},
	},
} satisfies Dictionary;

export default serviceContent;
