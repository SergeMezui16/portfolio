/**
 * The article itself. The HTML was produced and sanitised at build time by
 * `vite/markdown.ts`, from files that live in this repository — nothing a
 * visitor can write reaches this element.
 */
export const PostBody = ({ html }: { html: string }) => (
	<div
		className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-euro-stile prose-a:text-primary"
		// biome-ignore lint/security/noDangerouslySetInnerHtml: build-time output of our own markdown, already run through sanitize-html
		dangerouslySetInnerHTML={{ __html: html }}
	/>
);
