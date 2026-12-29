import { useNavigate } from "@tanstack/react-router";
import { getPrefix } from "intlayer";
import { useLocale } from "react-intlayer";
import type { FileRouteTypes } from "#/routeTree.gen";
import { LOCALE_ROUTE } from "./localized-link";

/**
 * Navigation that keeps the current language. Callers give a path as a reader
 * would write it — `/blog`, `/cv` — and the locale segment is added here, so
 * no screen has to remember that the route tree is prefixed.
 */

type StripLocalePrefix<T extends string> = T extends
	| `/${typeof LOCALE_ROUTE}`
	| `/${typeof LOCALE_ROUTE}/`
	? "/"
	: T extends `/${typeof LOCALE_ROUTE}/${infer Rest}`
		? `/${Rest}`
		: never;

export type LocalizedTo = StripLocalePrefix<FileRouteTypes["to"]>;

type NavigateResult = ReturnType<ReturnType<typeof useNavigate>>;

type LocalizedNavigate = {
	(to: LocalizedTo): NavigateResult;
	(opts: { to: LocalizedTo } & Record<string, unknown>): NavigateResult;
};

export const useLocalizedNavigate = (): LocalizedNavigate => {
	const navigate = useNavigate();
	const { locale } = useLocale();

	// The router's `to` is a literal union over the prefixed tree. The prefix
	// is added here, and the result cannot be expressed back into that union
	// without re-deriving the whole thing.
	// biome-ignore lint/suspicious/noExplicitAny: see above
	return ((args: any) => {
		const { localePrefix } = getPrefix(locale);

		if (typeof args === "string") {
			return navigate({
				to: `/${LOCALE_ROUTE}${args}`,
				params: { locale: localePrefix },
			});
		}

		const { to, ...rest } = args;

		return navigate({
			to: `/${LOCALE_ROUTE}${to}`,
			params: { locale: localePrefix, ...rest },
		});
	}) as LocalizedNavigate;
};
