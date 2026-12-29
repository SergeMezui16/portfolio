import { createFileRoute, redirect } from "@tanstack/react-router";
import { resumeUrl } from "#/kernel/config";
import { resolveLocale } from "#/kernel/i18n";
import { ResumeRedirectScreen } from "#/modules/resume";

export const Route = createFileRoute("/{-$locale}/cv")({
	beforeLoad: ({ params }) => {
		// `reloadDocument` because the target is a PDF served by the static
		// handler, not a route the client router can take over.
		throw redirect({
			href: resumeUrl(resolveLocale(params.locale)),
			reloadDocument: true,
		});
	},
	component: ResumeRedirectScreen,
});
