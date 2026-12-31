import { type IntlayerConfig, Locales } from "intlayer";

const config: IntlayerConfig = {
	internationalization: {
		locales: [Locales.ENGLISH, Locales.FRENCH, Locales.CHINESE],
		defaultLocale: Locales.ENGLISH,
	},
};

export default config;
