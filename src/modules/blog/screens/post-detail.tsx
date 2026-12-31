import { getRouteApi } from "@tanstack/react-router";
import { ArrowLeftIcon, InfoIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { Button } from "#/components/ui/button";
import { LocalizedLink } from "#/kernel/i18n";
import {
	PostBody,
	PostJsonLd,
	PostMeta,
	PostTags,
	RelatedPosts,
	TableOfContents,
} from "../components";

const route = getRouteApi("/{-$locale}/blog/$slug");

export const PostDetailScreen = () => {
	const { post, related, toc, locale, untranslated } = route.useLoaderData();
	const content = useIntlayer("blog");

	return (
		<div className="container pt-32 pb-24">
			<div className="mx-auto max-w-3xl laptop:mx-0 laptop:grid laptop:max-w-none laptop:grid-cols-[minmax(0,48rem)_16rem] laptop:justify-center laptop:gap-12">
				<article>
					<PostJsonLd locale={locale} post={post} />
					<MotionDiv className="mb-10">
						<Button asChild className="mb-6 -ml-3" size="sm" variant="ghost">
							<LocalizedLink to="/blog">
								<ArrowLeftIcon className="size-4" /> {content.back}
							</LocalizedLink>
						</Button>

						<PostTags tags={post.tags} />

						<h1 className="mt-4 font-bold text-4xl tablet:text-5xl">{post.title}</h1>
						<PostMeta className="mt-3" locale={locale} post={post} />

						{untranslated && (
							<p className="mt-6 flex items-start gap-2 rounded-md border border-dashed bg-muted/40 p-3 text-muted-foreground text-sm">
								<InfoIcon className="mt-0.5 h-4 w-4 shrink-0" />
								{content.untranslated}
							</p>
						)}
					</MotionDiv>

					<PostBody html={post.html} />

					<RelatedPosts locale={locale} posts={related} />
				</article>

				<TableOfContents entries={toc} />
			</div>
		</div>
	);
};
