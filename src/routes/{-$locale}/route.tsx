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
			{/*
			 * The grid is pinned to the viewport, not to the document. Scrolled
			 * with the page it ran out after one screen and left the rest bare,
			 * and the skew made it read as a stray shape rather than as the
			 * paper the site is printed on. Fixed and square, it stays put
			 * behind the content the whole way down.
			 */}
			<GridPattern
				className={cn(
					"fixed inset-0 z-0 h-dvh w-screen",
					"[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]",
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
			{/*
			 * `overflow-x-clip` rather than `overflow-hidden`: the latter makes
			 * this element a scroll container, and the article's sticky table
			 * of contents then sticks to something that never scrolls.
			 */}
			<div className="relative z-10 mx-auto min-h-dvh overflow-x-clip">
				<Header />
				<main>
					<Outlet />
				</main>
				<Footer />
			</div>
			<SocialBar />
		</>
	);
}
