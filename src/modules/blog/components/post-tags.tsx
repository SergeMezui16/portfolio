import { LocalizedLink } from "#/kernel/i18n";
import { useTagLabel } from "./use-tag-label";

/**
 * A post's tags. They link to the filtered list rather than being decoration:
 * a reader who liked one article on TanStack wants the other one.
 */
export const PostTags = ({ tags }: { tags: readonly string[] }) => {
	const label = useTagLabel();

	if (tags.length === 0) return null;

	return (
		<ul className="flex flex-wrap gap-2">
			{tags.map((tag) => (
				<li key={tag}>
					<LocalizedLink
						className="rounded-full border border-primary/30 px-2 py-0.5 font-mono text-primary text-xs transition-colors hover:border-primary hover:bg-primary/10"
						search={{ tag }}
						to="/blog"
					>
						{label(tag)}
					</LocalizedLink>
				</li>
			))}
		</ul>
	);
};
