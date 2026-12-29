import { getRouteApi } from "@tanstack/react-router";
import { RssIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { PostCard, TagFilter } from "../components";

const route = getRouteApi("/{-$locale}/blog/");

export const PostListScreen = () => {
	const { posts, tags, locale, feedUrl } = route.useLoaderData();
	const { tag } = route.useSearch();
	const content = useIntlayer("blog");

	return (
		<div className="container pt-32 pb-24">
			<MotionDiv className="mx-auto mt-10 flex w-full max-w-2xl flex-col items-center gap-4 text-center">
				<h1 className="font-thin text-6xl tablet:text-7xl">{content.title}</h1>
				<p className="text-muted-foreground">{content.tagline}</p>
				<a
					className="flex items-center gap-2 text-muted-foreground text-sm transition-colors hover:text-primary"
					href={feedUrl}
				>
					<RssIcon className="h-4 w-4" /> {content.feed}
				</a>
			</MotionDiv>

			<div className="mx-auto mt-12 max-w-3xl">
				<TagFilter active={tag} tags={tags} />
			</div>

			<div className="mx-auto mt-8 flex max-w-3xl flex-col gap-6">
				{posts.length === 0 && (
					<p className="py-16 text-center text-muted-foreground">
						{tag ? content.emptyForTag : content.empty}
					</p>
				)}
				{posts.map((post) => (
					<PostCard key={post.slug} locale={locale} post={post} />
				))}
			</div>
		</div>
	);
};
