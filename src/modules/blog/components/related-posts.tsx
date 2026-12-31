import { useIntlayer } from "react-intlayer";
import { type Locale, LocalizedLink } from "#/kernel/i18n";
import type { PostSummary } from "../model";
import { PostMeta } from "./post-meta";

/** What to read next, at the bottom of an article. */
export const RelatedPosts = ({
	posts,
	locale,
}: {
	posts: readonly PostSummary[];
	locale: Locale;
}) => {
	const content = useIntlayer("blog");

	if (posts.length === 0) return null;

	return (
		<section className="mt-16 border-t pt-10">
			<h2 className="mb-6 font-mono text-muted-foreground text-sm uppercase tracking-wider">
				{content.related}
			</h2>
			<ul className="grid gap-4 tablet:grid-cols-3">
				{posts.map((post) => (
					<li
						className="relative rounded-lg border bg-card p-4 transition-colors hover:border-primary"
						key={post.slug}
					>
						<h3 className="font-bold text-base">
							<LocalizedLink
								className="after:absolute after:inset-0"
								params={{ slug: post.slug }}
								to="/blog/$slug"
							>
								{post.title}
							</LocalizedLink>
						</h3>
						<PostMeta className="mt-2" locale={locale} post={post} />
					</li>
				))}
			</ul>
		</section>
	);
};
