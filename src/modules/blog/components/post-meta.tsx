import { useIntlayer } from "react-intlayer";
import { formatDate, type Locale } from "#/kernel/i18n";
import { cn } from "#/lib/utils";
import type { PostSummary } from "../model";

/** The one line under a title: when it was written and how long it takes. */
export const PostMeta = ({
	post,
	locale,
	className,
}: {
	post: PostSummary;
	locale: Locale;
	className?: string;
}) => {
	const content = useIntlayer("blog");

	return (
		<div className={cn("flex items-center gap-2 text-muted-foreground text-sm", className)}>
			<time dateTime={post.date}>{formatDate(post.date, locale)}</time>
			<span aria-hidden="true">·</span>
			<span>
				{post.readingMinutes} {content.readingTime}
			</span>
		</div>
	);
};
