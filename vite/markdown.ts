import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import sanitizeHtml from "sanitize-html";
import { createHighlighter, type Highlighter } from "shiki";
import type { Plugin } from "vite";

/**
 * Articles are compiled to HTML at build time, so no markdown parser, no
 * syntax highlighter and no sanitiser ever reaches the browser. A post is a
 * plain data module by the time a screen imports it, and the only cost the
 * reader pays is the HTML itself.
 */

/** A heading a reader can jump to. Only these two levels make the summary. */
export interface PostHeading {
	id: string;
	text: string;
	level: 2 | 3;
}

/** What `content/blog/<slug>.<locale>.md` becomes once compiled. */
export interface CompiledPost {
	slug: string;
	locale: string;
	title: string;
	date: string;
	excerpt: string;
	tags: string[];
	draft: boolean;
	html: string;
	headings: PostHeading[];
	readingMinutes: number;
	wordCount: number;
}

/**
 * The languages the highlighter is built with. Shiki loads grammars eagerly,
 * so this list is the price of the build and not of the page: anything absent
 * falls back to unhighlighted text rather than failing the build.
 */
const LANGUAGES = [
	"bash",
	"css",
	"diff",
	"docker",
	"html",
	"ini",
	"json",
	"js",
	"jsx",
	"markdown",
	"php",
	"sql",
	"ts",
	"tsx",
	"yaml",
] as const;

/**
 * Both themes are emitted at once as CSS variables (`--shiki-light`,
 * `--shiki-dark`) rather than one theme baked into the markup. The page then
 * switches with the rest of the interface, with no second copy of the code.
 */
const THEMES = { light: "github-light", dark: "github-dark" } as const;

/** Words a minute. Deliberately conservative: these are technical posts. */
const WORDS_PER_MINUTE = 200;

/**
 * Han characters a minute. Mandarin puts no spaces between words, so counting
 * whitespace reports a thousand characters as a hundred words and every
 * article as a one minute read.
 */
const CHARACTERS_PER_MINUTE = 350;

/** The Han ranges the articles actually use, including the compatibility block. */
const HAN = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g;

/**
 * Chinese punctuation. It is dropped rather than counted: left in, a full stop
 * with no space around it reads as a word of its own and inflates the count by
 * a third.
 */
const HAN_PUNCTUATION = /[\u3000-\u303f\ufe10-\ufe1f\uff01-\uff65]/g;

/** What the sanitiser lets through: Shiki's own markup, and nothing more. */
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
	allowedTags: [
		...sanitizeHtml.defaults.allowedTags,
		"img",
		"figure",
		"figcaption",
		"h1",
		"h2",
		"del",
	],
	allowedAttributes: {
		a: ["href", "name", "target", "rel", "title"],
		img: ["src", "alt", "title", "width", "height", "loading"],
		code: ["class", "style"],
		pre: ["class", "style", "tabindex"],
		span: ["class", "style"],
		h1: ["id"],
		h2: ["id"],
		h3: ["id"],
		h4: ["id"],
		th: ["colspan", "rowspan", "scope"],
		td: ["colspan", "rowspan"],
	},
	// Shiki colours every token with an inline style; stripping it would leave
	// the code block readable but monochrome.
	allowedSchemes: ["http", "https", "mailto"],
	transformTags: {
		a: (tagName, attribs) => {
			const href = attribs.href ?? "";
			const external = href.startsWith("http");
			return {
				tagName,
				attribs: external ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : attribs,
			};
		},
	},
};

/**
 * A heading id a URL fragment can carry: lowercase, accents folded, dashes.
 * Han characters are kept rather than stripped, because dropping them leaves a
 * Mandarin heading with an empty id and a summary whose links go nowhere.
 */
export function slugify(text: string): string {
	return text
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

/**
 * How long the post takes to read, from the prose alone. Code blocks are cut
 * out first: nobody reads a shell transcript at two hundred words a minute.
 * Han characters are counted on their own, a word is not a unit in Mandarin.
 */
export function readingTimeOf(markdown: string): {
	words: number;
	minutes: number;
} {
	const prose = markdown
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/`[^`]*`/g, " ")
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/[#>*_~|-]/g, " ");
	const characters = prose.match(HAN)?.length ?? 0;
	const words = prose
		.replace(HAN, " ")
		.replace(HAN_PUNCTUATION, " ")
		.split(/\s+/)
		.filter(Boolean).length;
	const minutes = Math.max(
		1,
		Math.round(words / WORDS_PER_MINUTE + characters / CHARACTERS_PER_MINUTE),
	);
	return { words: words + characters, minutes };
}

/**
 * `my-post.fr.md` → slug `my-post`, locale `fr`. A file with no locale suffix
 * is taken for the default one, so a single-language post needs no ceremony.
 */
export function identifyFile(
	filePath: string,
	defaultLocale: string,
): { slug: string; locale: string } {
	const name = basename(filePath).replace(/\.md$/, "");
	const match = name.match(/^(.+)\.([a-z]{2}(?:-[A-Z]{2})?)$/);
	if (!match) return { slug: name, locale: defaultLocale };
	return { slug: match[1], locale: match[2] };
}

function asStringArray(value: unknown): string[] {
	if (Array.isArray(value)) return value.map(String);
	if (typeof value === "string" && value.trim() !== "") {
		return value.split(",").map((part) => part.trim());
	}
	return [];
}

/** A date as `yyyy-mm-dd`, whatever YAML made of it. */
function asIsoDate(value: unknown): string {
	if (value instanceof Date) return value.toISOString().slice(0, 10);
	return String(value ?? "");
}

function buildMarked(highlighter: Highlighter, headings: PostHeading[]): Marked {
	const marked = new Marked();
	const seen = new Map<string, number>();

	marked.use({
		async: true,
		gfm: true,
		walkTokens: (token) => {
			if (token.type !== "code") return;
			const code = token as Tokens.Code;
			const lang = (code.lang ?? "").split(/\s+/)[0];
			const known = (LANGUAGES as readonly string[]).includes(lang);
			code.text = highlighter.codeToHtml(code.text, {
				lang: known ? lang : "text",
				themes: THEMES,
				defaultColor: false,
			});
			code.escaped = true;
		},
		renderer: {
			// Shiki already produced the whole <pre><code> block.
			code({ text }) {
				return text;
			},
			heading(token) {
				const depth = token.depth;
				const text = this.parser.parseInline(token.tokens);
				const plain = token.text.replace(/<[^>]+>/g, "");
				// A heading of nothing but punctuation would slug to an empty id.
				const base = slugify(plain) || "section";
				const count = seen.get(base) ?? 0;
				seen.set(base, count + 1);
				const id = count === 0 ? base : `${base}-${count}`;
				if (depth === 2 || depth === 3) {
					headings.push({ id, text: plain, level: depth });
				}
				return `<h${depth} id="${id}">${text}</h${depth}>\n`;
			},
		},
	});

	return marked;
}

export async function compilePost(
	raw: string,
	filePath: string,
	highlighter: Highlighter,
	defaultLocale: string,
): Promise<CompiledPost> {
	const { data, content } = matter(raw);
	const { slug, locale } = identifyFile(filePath, defaultLocale);
	const headings: PostHeading[] = [];
	const marked = buildMarked(highlighter, headings);
	const rendered = await marked.parse(content);
	const { words, minutes } = readingTimeOf(content);

	return {
		slug: String(data.slug ?? slug),
		locale: String(data.locale ?? locale),
		title: String(data.title ?? slug),
		date: asIsoDate(data.date),
		excerpt: String(data.excerpt ?? ""),
		tags: asStringArray(data.tags),
		draft: data.draft === true,
		html: sanitizeHtml(rendered, SANITIZE_OPTIONS),
		headings,
		readingMinutes: minutes,
		wordCount: words,
	};
}

/**
 * Turns every `.md` import into a `CompiledPost` module. The highlighter is
 * created once and shared: building it per file costs about a second each.
 */
export function markdown(options: { defaultLocale: string }): Plugin {
	let highlighter: Highlighter | undefined;

	const highlighterFor = async () => {
		if (!highlighter) {
			highlighter = await createHighlighter({
				themes: [THEMES.light, THEMES.dark],
				langs: [...LANGUAGES],
			});
		}
		return highlighter;
	};

	return {
		name: "portfolio:markdown",
		enforce: "pre",
		async transform(_code, id) {
			const [filePath] = id.split("?");
			if (!filePath.endsWith(".md")) return null;

			const raw = await readFile(filePath, "utf8");
			const post = await compilePost(raw, filePath, await highlighterFor(), options.defaultLocale);

			return {
				code: `export default ${JSON.stringify(post)};`,
				map: null,
			};
		},
		buildEnd() {
			highlighter?.dispose();
			highlighter = undefined;
		},
	};
}
