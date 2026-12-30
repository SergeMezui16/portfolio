import { ArrowRightIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import type { Locale } from "#/kernel/i18n";
import { LocalizedLink } from "#/kernel/i18n";
import type { PostSummary } from "../model";
import { PostMeta } from "./post-meta";
import { PostTags } from "./post-tags";

/** One entry on the list. The whole card is the link; the arrow is a hint. */
export const PostCard = ({ post, locale }: { post: PostSummary; locale: Locale }) => {
	const content = useIntlayer("blog");

	return (
		<MotionDiv className="group relative rounded-lg border bg-card shadow-xs transition-[border-color,box-shadow] duration-200 ease-out hover:border-primary hover:shadow-md">
			<article className="flex flex-col gap-3 p-6">
				<PostTags tags={post.tags} />
				<h2 className="font-bold text-2xl">
					<LocalizedLink
						className="after:absolute after:inset-0"
						params={{ slug: post.slug }}
						to="/blog/$slug"
					>
						{post.title}
					</LocalizedLink>
				</h2>
				<PostMeta locale={locale} post={post} />
				<p className="text-muted-foreground">{post.excerpt}</p>
				{/*
				 * The hint used to appear on hover only, which left a phone with no
				 * sign that the card was a link at all.
				 */}
				<span className="mt-2 flex items-center justify-end gap-1 text-muted-foreground text-sm transition-colors group-hover:text-primary">
					{content.readMore}{" "}
					<ArrowRightIcon className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
				</span>
			</article>
		</MotionDiv>
	);
};
