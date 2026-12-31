import { useIntlayer } from "react-intlayer";

/**
 * A tag's label in the reader's language. The frontmatter holds a slug, which
 * is what the URL carries and what the filter matches on; this turns it into
 * something to read. A tag the dictionary does not know falls back to its own
 * slug, so writing an article with a new tag never breaks the list.
 */
export function useTagLabel(): (tag: string) => string {
	const content = useIntlayer("blog");
	const labels = content.tags as unknown as Record<string, { value: string } | undefined>;
	return (tag) => labels[tag]?.value ?? tag;
}
