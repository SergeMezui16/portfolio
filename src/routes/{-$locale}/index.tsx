import { createFileRoute } from "@tanstack/react-router";
import { getIntlayer } from "intlayer";
import { resolveLocale } from "#/kernel/i18n";
import { pageMeta } from "#/kernel/seo";
import { HomeScreen } from "#/modules/home";

export const Route = createFileRoute("/{-$locale}/")({
	component: HomeScreen,
	head: ({ params }) => {
		const locale = resolveLocale(params.locale);
		const { meta } = getIntlayer("app", locale);
		return pageMeta({
			title: String(meta.title),
			description: String(meta.description),
			locale,
			path: "/",
		});
	},
});
