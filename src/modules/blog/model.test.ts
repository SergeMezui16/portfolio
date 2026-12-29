import { describe, expect, it } from "vitest";
import {
	byRecency,
	collectTags,
	filterByTag,
	isPublished,
	type Post,
	readablePosts,
	relatedPosts,
	tableOfContents,
	translationsFor,
} from "./model";

function post(overrides: Partial<Post> & Pick<Post, "slug" | "locale">): Post {
	return {
		title: overrides.slug,
		date: "2026-01-01",
		excerpt: "",
		tags: [],
		draft: false,
		html: "",
		headings: [],
		readingMinutes: 1,
		wordCount: 100,
		...overrides,
	};
}

describe("isPublished", () => {
	const now = new Date("2026-06-01T00:00:00Z");

	it("hides a draft whatever its date", () => {
		expect(isPublished(post({ slug: "a", locale: "en", draft: true }), now)).toBe(false);
	});

	it("hides a post dated after today", () => {
		expect(isPublished(post({ slug: "a", locale: "en", date: "2026-12-25" }), now)).toBe(false);
	});

	it("shows a post dated today", () => {
		expect(isPublished(post({ slug: "a", locale: "en", date: "2026-06-01" }), now)).toBe(true);
	});

	it("shows a post with no date rather than swallowing it", () => {
		expect(isPublished(post({ slug: "a", locale: "en", date: "" }), now)).toBe(true);
	});
});

describe("byRecency", () => {
	it("puts the newest first", () => {
		const older = post({ slug: "a", locale: "en", date: "2026-01-01" });
		const newer = post({ slug: "b", locale: "en", date: "2026-02-01" });
		expect([older, newer].sort(byRecency).map((p) => p.slug)).toEqual(["b", "a"]);
	});

	it("falls back to the title on the same day", () => {
		const beta = post({ slug: "b", locale: "en", title: "Beta" });
		const alpha = post({ slug: "a", locale: "en", title: "Alpha" });
		expect([beta, alpha].sort(byRecency).map((p) => p.title)).toEqual(["Alpha", "Beta"]);
	});
});

describe("translationsFor", () => {
	const library = [
		post({ slug: "one", locale: "en", title: "One" }),
		post({ slug: "one", locale: "fr", title: "Un" }),
		post({ slug: "two", locale: "en", title: "Two", date: "2026-02-01" }),
	];

	it("gives the reader their own language when it exists", () => {
		expect(translationsFor(library, "fr").find((p) => p.slug === "one")?.title).toBe("Un");
	});

	it("falls back to the default language rather than hiding the post", () => {
		expect(translationsFor(library, "fr").find((p) => p.slug === "two")?.title).toBe("Two");
	});

	it("returns one entry per slug", () => {
		expect(translationsFor(library, "fr")).toHaveLength(2);
		expect(translationsFor(library, "en")).toHaveLength(2);
	});

	it("does not care which order the files were read in", () => {
		const reversed = [...library].reverse();
		expect(translationsFor(reversed, "fr").find((p) => p.slug === "one")?.title).toBe("Un");
	});

	it("sorts what it returns, newest first", () => {
		expect(translationsFor(library, "en").map((p) => p.slug)).toEqual(["two", "one"]);
	});
});

describe("readablePosts", () => {
	it("drops drafts before choosing a translation", () => {
		const library = [
			post({ slug: "one", locale: "en", title: "One" }),
			post({ slug: "one", locale: "fr", title: "Un", draft: true }),
		];
		expect(readablePosts(library, "fr").map((p) => p.title)).toEqual(["One"]);
	});
});

describe("filterByTag", () => {
	const library = [
		post({ slug: "a", locale: "en", tags: ["react", "tanstack"] }),
		post({ slug: "b", locale: "en", tags: ["php"] }),
	];

	it("keeps every post when no tag is asked for", () => {
		expect(filterByTag(library)).toHaveLength(2);
	});

	it("keeps only the posts carrying the tag", () => {
		expect(filterByTag(library, "react").map((p) => p.slug)).toEqual(["a"]);
	});

	it("returns nothing for a tag nobody uses", () => {
		expect(filterByTag(library, "cobol")).toEqual([]);
	});
});

describe("collectTags", () => {
	it("counts each tag and puts the most used first", () => {
		const library = [
			post({ slug: "a", locale: "en", tags: ["react", "php"] }),
			post({ slug: "b", locale: "en", tags: ["react"] }),
			post({ slug: "c", locale: "en", tags: ["react", "php"] }),
		];
		expect(collectTags(library)).toEqual([
			{ tag: "react", count: 3 },
			{ tag: "php", count: 2 },
		]);
	});
});

describe("relatedPosts", () => {
	const current = post({ slug: "current", locale: "en", tags: ["react", "tanstack"] });
	const library = [
		current,
		post({ slug: "both", locale: "en", tags: ["react", "tanstack"], date: "2025-01-01" }),
		post({ slug: "one", locale: "en", tags: ["react"], date: "2026-05-01" }),
		post({ slug: "none", locale: "en", tags: ["php"], date: "2026-06-01" }),
	];

	it("never suggests the post being read", () => {
		expect(relatedPosts(library, current).map((p) => p.slug)).not.toContain("current");
	});

	it("ranks by shared tags before recency", () => {
		expect(relatedPosts(library, current).map((p) => p.slug)).toEqual(["both", "one", "none"]);
	});

	it("honours the limit", () => {
		expect(relatedPosts(library, current, 2)).toHaveLength(2);
	});
});

describe("tableOfContents", () => {
	it("nests an h3 under the h2 above it", () => {
		const toc = tableOfContents([
			{ id: "a", text: "A", level: 2 },
			{ id: "a1", text: "A1", level: 3 },
			{ id: "b", text: "B", level: 2 },
		]);
		expect(toc).toHaveLength(2);
		expect(toc[0].children.map((child) => child.id)).toEqual(["a1"]);
	});

	it("gives no summary for a post with a single heading", () => {
		expect(tableOfContents([{ id: "a", text: "A", level: 2 }])).toEqual([]);
	});

	it("gives no summary for a post with none", () => {
		expect(tableOfContents([])).toEqual([]);
	});

	it("tolerates a post that opens on an h3", () => {
		const toc = tableOfContents([
			{ id: "a", text: "A", level: 3 },
			{ id: "b", text: "B", level: 2 },
		]);
		expect(toc.map((entry) => entry.id)).toEqual(["a", "b"]);
	});
});
