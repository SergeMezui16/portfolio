import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const homeContent = {
	key: "home",
	content: {
		name: t({ en: "Serge Mezui", fr: "Serge Mezui", zh: "Serge Mezui" }),
		bio: t({
			en: "Full Stack Developer. I am a web enthusiast who develops solutions to make your life easier and improve your experience through the web.",
			fr: "Développeur Full Stack. Je suis un passionné du web qui développe des solutions pour vous faciliter la vie et améliorer votre expérience sur le web.",
			zh: "全栈开发者。我热爱网页开发，做的是让你少花力气、用得更顺的东西。",
		}),
		nickName: t({ en: "the Freak.", fr: "the Freak.", zh: "技术怪咖。" }),
		next: t({ en: "See more", fr: "Voir plus", zh: "了解更多" }),
		cv: t({ en: "My Resume", fr: "Mon CV", zh: "我的简历" }),
		photo: {
			open: t({
				en: "See the photo full size",
				fr: "Voir la photo en grand",
				zh: "查看大图",
			}),
			taken: t({
				en: "7 October 2026, 17:27",
				fr: "7 octobre 2026, 17h27",
				zh: "2026 年 10 月 7 日 17:27",
			}),
			place: t({ en: "Bikele Château", fr: "Bikele Château", zh: "Bikele Château" }),
			device: t({ en: "Galaxy S25+", fr: "Galaxy S25+", zh: "Galaxy S25+" }),
		},
	},
} satisfies Dictionary;

export default homeContent;
