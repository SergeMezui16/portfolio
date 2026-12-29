import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { IntlayerProvider } from "react-intlayer";
import { GridPattern } from "#/components/grid-pattern";
import { isLocale, resolveLocale, useI18nHtmlAttributes } from "#/kernel/i18n";
import { Footer, Header, NotFoundScreen, SocialBar } from "#/kernel/shell";
import { cn } from "#/lib/utils";

export const Route = createFileRoute("/{-$locale}")({
	// The locale segment is optional, so without this check `/anything` would
	// match it and serve the home page under an endless supply of URLs.
	beforeLoad: ({ params }) => {
		if (params.locale !== undefined && !isLocale(params.locale)) throw notFound();
	},
	component: LayoutComponent,
	notFoundComponent: NotFoundScreen,
});

function LayoutComponent() {
	const { locale } = Route.useParams();

	return (
		<IntlayerProvider locale={resolveLocale(locale)}>
			<Layout />
		</IntlayerProvider>
	);
}

function Layout() {
	useI18nHtmlAttributes();

	return (
		<>
			<div className="relative min-h-screen bg-background">
				<GridPattern
					className={cn(
						"pointer-events-none absolute inset-0 top-20 z-10 h-screen",
						"[mask-image:radial-gradient(700px_circle_at_center,white,transparent)]",
						"skew-y-12 opacity-70",
					)}
					height={40}
					squares={[
						[4, 4],
						[5, 1],
						[8, 2],
						[5, 3],
						[5, 5],
					]}
					width={40}
					x={-1}
					y={-1}
				/>
				<div className="relative z-10 mx-auto overflow-hidden">
					<Header />
					<main>
						<Outlet />
					</main>
					<Footer />
				</div>
			</div>
			<SocialBar />
		</>
	);
}
