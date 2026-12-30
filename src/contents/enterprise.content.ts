import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const enterpriseContent = {
	key: "enterprise",
	content: {
		title: t({ en: "They trusted me", fr: "Ils m'ont fait confiance", zh: "他们选择了我" }),
		question: t({
			en: "Who have you worked with?",
			fr: "Avec qui avez-vous travaillé ?",
			zh: "你和谁合作过？",
		}),
	},
} satisfies Dictionary;

export default enterpriseContent;
