import { describe, expect, it } from "vitest";
import { identifyFile, readingTimeOf, slugify } from "./markdown";

describe("slugify", () => {
	it("folds accents so a French heading gets a usable fragment", () => {
		expect(slugify("Déploiement à une origine")).toBe("deploiement-a-une-origine");
	});

	it("collapses punctuation into single dashes", () => {
		expect(slugify("What I gave up — in order!")).toBe("what-i-gave-up-in-order");
	});

	it("leaves no dash hanging at either end", () => {
		expect(slugify("  Hello?  ")).toBe("hello");
	});

	it("keeps Han characters, so a Mandarin heading still gets an id", () => {
		expect(slugify("\u6211\u8981\u7684\u662f\u4ec0\u4e48")).toBe(
			"\u6211\u8981\u7684\u662f\u4ec0\u4e48",
		);
	});

	it("joins Han and Latin across the punctuation between them", () => {
		expect(slugify("\u4e00\u4e2a\u6e90\uff0cTanStack Router")).toBe(
			"\u4e00\u4e2a\u6e90-tanstack-router",
		);
	});
});

describe("readingTimeOf", () => {
	it("never reports less than a minute", () => {
		expect(readingTimeOf("Three words here").minutes).toBe(1);
	});

	it("counts prose at roughly two hundred words a minute", () => {
		const prose = "word ".repeat(600);
		expect(readingTimeOf(prose).minutes).toBe(3);
	});

	it("does not count a code block as prose", () => {
		const withCode = `intro\n\n\`\`\`ts\n${"const x = 1;\n".repeat(200)}\`\`\`\n`;
		expect(readingTimeOf(withCode).words).toBeLessThan(10);
	});

	it("counts a link by its text, not its URL", () => {
		expect(readingTimeOf("see [the docs](https://example.com/a/b/c)").words).toBe(3);
	});

	it("counts Han characters one by one, not by the spaces between them", () => {
		// A thousand characters with no spaces would otherwise read as a handful
		// of words and report one minute for every Mandarin article.
		const prose = "\u5b83\u80fd\u7528\u3002".repeat(250);
		expect(readingTimeOf(prose).words).toBe(750);
		expect(readingTimeOf(prose).minutes).toBe(2);
	});
});

describe("identifyFile", () => {
	it("splits a slug from its language suffix", () => {
		expect(identifyFile("/content/blog/why-tanstack-start.fr.md", "en")).toEqual({
			slug: "why-tanstack-start",
			locale: "fr",
		});
	});

	it("takes a file with no suffix for the default language", () => {
		expect(identifyFile("/content/blog/notes.md", "en")).toEqual({
			slug: "notes",
			locale: "en",
		});
	});

	it("keeps dots that are part of the name", () => {
		expect(identifyFile("/content/blog/node.js-at-last.en.md", "en")).toEqual({
			slug: "node.js-at-last",
			locale: "en",
		});
	});
});
