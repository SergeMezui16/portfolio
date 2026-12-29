import { createFileRoute, notFound } from "@tanstack/react-router";
import { resolveLocale } from "#/kernel/i18n";
import { pageMeta } from "#/kernel/seo";

/**
 * Anything the other routes did not claim. Throwing rather than rendering is
 * what gives the response a real 404 status; the layout's `notFoundComponent`
 * then draws the page, frame and all.
 */
export const Route = createFileRoute("/{-$locale}/$")({
	loader: () => {
		throw notFound();
	},
	head: ({ params }) =>
		pageMeta({
			title: "404 — Serge Mezui",
			description: "",
			locale: resolveLocale(params.locale),
			path: "/404",
			noIndex: true,
		}),
});
