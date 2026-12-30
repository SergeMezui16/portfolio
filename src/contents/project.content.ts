import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const projectContent = {
	key: "project",
	content: {
		title: t({ en: "My Projects", fr: "Mes Projets", zh: "我的项目" }),
		question: t({
			en: "What did you already done?",
			fr: "Qu'avez-vous déjà fait ?",
			zh: "你做过什么？",
		}),
		visit: t({ en: "Visit", fr: "Visiter", zh: "访问" }),
		projects: {
			transitup: {
				name: t({ en: "Transit'Up", fr: "Transit'Up", zh: "Transit'Up" }),
				description: t({
					en: "Digital solution to quote and transit parcels around the world.",
					fr: "Solution numérique pour coter et faire transiter les colis dans le monde entier.",
					zh: "一套报价和跨境包裹运输的数字化方案。",
				}),
			},
			spacecoder: {
				name: t({ en: "SpaceCoder", fr: "SpaceCoder", zh: "SpaceCoder" }),
				description: t({
					en: "Share tips and tools to better immerse yourself in digital tool.",
					fr: "Partager des conseils et des outils pour mieux s'imprégner de l'outil numérique.",
					zh: "分享上手数字工具的方法和资源。",
				}),
			},
			servant: {
				name: t({ en: "Servant", fr: "Servant", zh: "Servant" }),
				description: t({
					en: "Cameroon independent mass workers census project.",
					fr: "Projet de recensement indépendant des servants de messe au Cameroun.",
					zh: "喀麦隆辅祭人员的独立普查项目。",
				}),
			},
			spacecoderapi: {
				name: t({ en: "SpaceCoder API", fr: "SpaceCoder API", zh: "SpaceCoder API" }),
				description: t({
					en: "SpaceCoder's V3 Application Programming Interface.",
					fr: "API de SpaceCoder V3.",
					zh: "SpaceCoder 第三版的应用程序接口。",
				}),
			},
			akomaserver: {
				name: t({ en: "Akoma Server", fr: "Akoma Server", zh: "Akoma Server" }),
				description: t({
					en: "Software for managing corporate communication, data sharing and storage in a secure, synchronized way.",
					fr: "Logiciel permettant de gérer la communication, le partage et le stockage de données au sein de l'entreprise de manière sécurisée et synchronisée.",
					zh: "面向企业的通信、数据共享与存储管理软件，安全且保持同步。",
				}),
			},
		},
	},
} satisfies Dictionary;

export default projectContent;
