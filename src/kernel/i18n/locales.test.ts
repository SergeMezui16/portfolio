import { describe, expect, it } from "vitest";
import intlayerConfig from "../../../intlayer.config";
import {
	absoluteUrl,
	DEFAULT_LOCALE,
	formatDate,
	isLocale,
	LOCALES,
	localePath,
	resolveLocale,
} from "./locales";

describe("the locale list", () => {
	it("says what intlayer.config.ts says", () => {
		expect([...LOCALES]).toEqual(intlayerConfig.internationalization?.locales);
		expect(DEFAULT_LOCALE).toBe(intlayerConfig.internationalization?.defaultLocale);
	});
});

describe("isLocale", () => {
	it("accepts a language the site speaks", () => {
		expect(isLocale("fr")).toBe(true);
		expect(isLocale("zh")).toBe(true);
	});

	it("rejects anything else", () => {
		expect(isLocale("de")).toBe(false);
		expect(isLocale(undefined)).toBe(false);
		expect(isLocale(42)).toBe(false);
	});
});

describe("resolveLocale", () => {
	it("reads the route param", () => {
		expect(resolveLocale("fr")).toBe("fr");
	});

	it("falls back to the default when the segment is absent", () => {
		expect(resolveLocale(undefined)).toBe("en");
	});

	it("falls back rather than trusting a param from the URL bar", () => {
		expect(resolveLocale("../etc")).toBe("en");
	});
});

describe("localePath", () => {
	it("leaves the default language unprefixed", () => {
		expect(localePath("en", "/blog")).toBe("/blog");
		expect(localePath("en", "/")).toBe("/");
		expect(localePath("en")).toBe("/");
	});

	it("prefixes every other language", () => {
		expect(localePath("fr", "/blog")).toBe("/fr/blog");
		expect(localePath("zh", "/blog")).toBe("/zh/blog");
		expect(localePath("fr", "/")).toBe("/fr");
	});

	it("tolerates a path given without its leading slash", () => {
		expect(localePath("fr", "blog")).toBe("/fr/blog");
	});
});

describe("absoluteUrl", () => {
	it("joins origin and path without doubling the slash", () => {
		expect(absoluteUrl("https://example.com/", "fr", "/blog")).toBe("https://example.com/fr/blog");
	});
});

describe("formatDate", () => {
	it("writes the date in the reader's language", () => {
		expect(formatDate("2026-03-09", "en")).toBe("March 9, 2026");
		expect(formatDate("2026-03-09", "fr")).toBe("9 mars 2026");
		expect(formatDate("2026-03-09", "zh")).toBe("2026年3月9日");
	});

	it("hands back what it was given when that is not a date", () => {
		expect(formatDate("soon", "en")).toBe("soon");
	});
});
