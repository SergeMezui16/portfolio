import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const contactContent = {
	key: "contact",
	content: {
		title: t({ en: "Contacts", fr: "Contacts", zh: "联系方式" }),
		question: t({
			en: "How can I find you?",
			fr: "Comment puis-je vous trouver ?",
			zh: "怎么找到你？",
		}),
		phone: t({ en: "Phone", fr: "Téléphone", zh: "电话" }),
		email: t({ en: "Email", fr: "Adresse email", zh: "邮箱" }),
		location: t({ en: "Location", fr: "Localisation", zh: "所在地" }),
		country: t({ en: "Motherland", fr: "Origine", zh: "籍贯" }),
		wechat: t({ en: "WeChat", fr: "WeChat", zh: "微信" }),
		from: t({ en: "From Gabon", fr: "Gabon", zh: "加蓬" }),
		resume: t({ en: "My Resume", fr: "Mon CV", zh: "我的简历" }),
		open_resume: t({
			en: "click to open resume",
			fr: "cliquez pour voir le CV",
			zh: "点击查看简历",
		}),
	},
} satisfies Dictionary;

export default contactContent;
