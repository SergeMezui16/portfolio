import { describe, expect, it } from "vitest";
import { LOCALES } from "../i18n/locales";
import { escapeXml, renderFeed, renderSitemap } from "./feed";

describe("escapeXml", () => {
	it("escapes every character XML cares about", () => {
		expect(escapeXml(`a & b < c > d " e ' f`)).toBe("a &amp; b &lt; c &gt; d &quot; e &apos; f");
	});

	it("escapes the ampersand before the entities it introduces", () => {
		expect(escapeXml("<a>")).toBe("&lt;a&gt;");
		expect(escapeXml("&lt;")).toBe("&amp;lt;");
	});
});

describe("renderSitemap", () => {
	const xml = renderSitemap([
		{ path: "/", lastModified: "2026-12-01" },
		{ path: "/blog/one", lastModified: "2026-11-18", locales: ["en"] },
	]);

	it("emits one url per language of each page", () => {
		expect(xml.match(/<url>/g)).toHaveLength(LOCALES.length + 1);
	});

	it("leaves the default language unprefixed", () => {
		expect(xml).toContain("<loc>https://sergemezui.dev/</loc>");
		expect(xml).toContain("<loc>https://sergemezui.dev/fr</loc>");
	});

	it("honours a page that exists in one language only", () => {
		expect(xml).toContain("<loc>https://sergemezui.dev/blog/one</loc>");
		expect(xml).not.toContain("https://sergemezui.dev/fr/blog/one");
	});

	it("carries the last modification date", () => {
		expect(xml).toContain("<lastmod>2026-11-18</lastmod>");
	});

	it("is a well-formed document", () => {
		expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
		expect(xml.trimEnd().endsWith("</urlset>")).toBe(true);
	});
});

describe("renderFeed", () => {
	const xml = renderFeed({
		title: "Blog",
		description: "Notes",
		locale: "fr",
		items: [
			{
				title: "Titre & suite",
				description: "Résumé",
				path: "/blog/one",
				date: "2026-11-18",
				categories: ["react"],
			},
		],
	});

	it("points at itself, in the right language", () => {
		expect(xml).toContain('href="https://sergemezui.dev/fr/rss.xml"');
		expect(xml).toContain("<language>fr</language>");
	});

	it("links each item at its localised URL", () => {
		expect(xml).toContain("<link>https://sergemezui.dev/fr/blog/one</link>");
	});

	it("escapes titles rather than breaking the document", () => {
		expect(xml).toContain("<title>Titre &amp; suite</title>");
	});

	it("dates items the way RSS readers expect", () => {
		expect(xml).toContain("<pubDate>Wed, 18 Nov 2026 00:00:00 GMT</pubDate>");
	});
});
