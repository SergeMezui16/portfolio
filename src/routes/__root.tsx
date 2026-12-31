import { createRootRoute, HeadContent, Outlet, Scripts, useParams } from "@tanstack/react-router";
import { AUTHOR } from "#/kernel/config";
import { resolveLocale } from "#/kernel/i18n";
import { ThemeProvider } from "#/kernel/theme";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ name: "theme-color", content: "#7c3aed" },
			{ name: "author", content: AUTHOR.name },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
			{ rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
			{ rel: "apple-touch-icon", href: "/logo.jpg" },
			{ rel: "manifest", href: "/manifest.json" },
			{ rel: "alternate", type: "application/rss+xml", title: "Serge Mezui", href: "/rss.xml" },
		],
	}),
	component: RootComponent,
});

function RootComponent() {
	// Read from the route rather than from the i18n runtime: this element is
	// rendered on the server, where the URL is the only thing that knows which
	// language the page is in.
	const params = useParams({ strict: false });
	const locale = resolveLocale(params.locale);

	return (
		<html lang={locale} suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body>
				<ThemeProvider defaultTheme="system" storageKey="theme">
					<Outlet />
				</ThemeProvider>
				<Scripts />
			</body>
		</html>
	);
}
