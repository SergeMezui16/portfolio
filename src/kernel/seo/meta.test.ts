import { describe, expect, it } from "vitest";
import { LOCALES } from "../i18n/locales";
import { articleJsonLd, pageMeta } from "./meta";

const base = {
	title: "Blog",
	description: "Thoughts on building for the web.",
	locale: "fr" as const,
	path: "/blog",
};

function contentOf(meta: ReturnType<typeof pageMeta>["meta"], key: string) {
	return meta.find((tag) => tag.name === key || tag.property === key)?.content;
}

describe("pageMeta", () => {
	it("puts the title first, where the head renderer expects it", () => {
		expect(pageMeta(base).meta[0]).toEqual({ title: "Blog" });
	});

	it("builds the canonical URL from the locale's own path", () => {
		const { links } = pageMeta(base);
		expect(links.find((link) => link.rel === "canonical")?.href).toBe(
			"https://sergemezui.dev/fr/blog",
		);
	});

	it("points every language at every other one, x-default included", () => {
		const alternates = pageMeta(base).links.filter((link) => link.rel === "alternate");
		expect(alternates.map((link) => link.hrefLang)).toEqual([...LOCALES, "x-default"]);
		expect(alternates.map((link) => link.href)).toEqual([
			"https://sergemezui.dev/blog",
			"https://sergemezui.dev/fr/blog",
			"https://sergemezui.dev/zh/blog",
			"https://sergemezui.dev/blog",
		]);
	});

	it("makes the social image absolute", () => {
		expect(contentOf(pageMeta(base).meta, "og:image")).toBe(
			"https://sergemezui.dev/fr-opengraph.png",
		);
	});

	it("says nothing about robots on an ordinary page", () => {
		expect(contentOf(pageMeta(base).meta, "robots")).toBeUndefined();
	});

	it("keeps a page out of the index when asked", () => {
		expect(contentOf(pageMeta({ ...base, noIndex: true }).meta, "robots")).toBe(
			"noindex, nofollow",
		);
	});

	it("adds the article tags only for an article", () => {
		const website = pageMeta(base).meta.filter((tag) => tag.property === "article:tag");
		expect(website).toHaveLength(0);

		const article = pageMeta({
			...base,
			type: "article",
			publishedAt: "2026-03-09",
			tags: ["react", "tanstack"],
		}).meta;
		expect(article.filter((tag) => tag.property === "article:tag")).toHaveLength(2);
		expect(contentOf(article, "article:published_time")).toBe("2026-03-09");
	});
});

describe("articleJsonLd", () => {
	it("describes the post as a BlogPosting a crawler can read", () => {
		const parsed = JSON.parse(articleJsonLd({ ...base, publishedAt: "2026-03-09" }));
		expect(parsed["@type"]).toBe("BlogPosting");
		expect(parsed.inLanguage).toBe("fr");
		expect(parsed.mainEntityOfPage).toBe("https://sergemezui.dev/fr/blog");
	});
});
