import { useIntlayer } from "react-intlayer";
import { LocalizedLink } from "#/kernel/i18n";
import { cn } from "#/lib/utils";
import type { TagCount } from "../model";
import { useTagLabel } from "./use-tag-label";

const PILL =
	"rounded-full border px-3 py-1 font-mono text-xs transition-colors hover:border-primary";

/**
 * The tag bar above the list. The selection lives in the URL rather than in
 * component state, so a filtered list is a link somebody can send.
 */
export const TagFilter = ({ tags, active }: { tags: readonly TagCount[]; active?: string }) => {
	const content = useIntlayer("blog");
	const label = useTagLabel();

	if (tags.length === 0) return null;

	return (
		<nav aria-label={content.filterLabel.value} className="flex flex-wrap gap-2">
			<LocalizedLink
				className={cn(PILL, active ? "border-border" : "border-primary bg-primary/10 text-primary")}
				search={{}}
				to="/blog"
			>
				{content.allTags}
			</LocalizedLink>
			{tags.map(({ tag, count }) => (
				<LocalizedLink
					className={cn(
						PILL,
						active === tag ? "border-primary bg-primary/10 text-primary" : "border-border",
					)}
					key={tag}
					search={{ tag }}
					to="/blog"
				>
					{label(tag)}
					<span className="ml-1.5 text-muted-foreground">{count}</span>
				</LocalizedLink>
			))}
		</nav>
	);
};
