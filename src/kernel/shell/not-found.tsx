import { useParams } from "@tanstack/react-router";
import { IntlayerProvider, useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { Button } from "#/components/ui/button";
import { LocalizedLink, resolveLocale } from "#/kernel/i18n";
import { Footer } from "./footer";
import { Header } from "./header";
import { SocialBar } from "./social-bar";

/**
 * What a reader gets for an address that leads nowhere. It offers the two
 * places anybody actually wanted rather than apologising at length.
 */
export const NotFoundScreen = () => {
	const content = useIntlayer("app");

	return (
		<div className="container flex min-h-screen flex-col items-center justify-center gap-6 text-center">
			<MotionDiv className="flex flex-col items-center gap-4">
				<p className="font-euro-stile font-thin text-8xl text-primary tablet:text-9xl">404</p>
				<h1 className="font-bold text-3xl tablet:text-4xl">{content.notFound.title}</h1>
				<p className="max-w-md text-muted-foreground">{content.notFound.description}</p>
				<div className="mt-4 flex gap-3">
					<LocalizedLink to="/">
						<Button>{content.notFound.home}</Button>
					</LocalizedLink>
					<LocalizedLink to="/blog">
						<Button variant="secondary">{content.notFound.blog}</Button>
					</LocalizedLink>
				</div>
			</MotionDiv>
		</div>
	);
};

/**
 * The same thing, with the frame around it. The layout route renders
 * `NotFoundScreen` because the frame is already there; this is for an address
 * that never reached the layout at all — an unknown first segment, which the
 * optional locale parameter would otherwise swallow.
 */
export const NotFoundPage = () => {
	const params = useParams({ strict: false });

	return (
		<IntlayerProvider locale={resolveLocale(params.locale)}>
			<div className="relative min-h-screen bg-background">
				<div className="relative z-10 mx-auto overflow-hidden">
					<Header />
					<main>
						<NotFoundScreen />
					</main>
					<Footer />
				</div>
			</div>
			<SocialBar />
		</IntlayerProvider>
	);
};
