import type { ReactNode } from "react";
import { MotionDiv } from "#/components/motion";
import { cn } from "#/lib/utils";

/**
 * One frame for the six parts of the home page. Each of them used to set its
 * own height, its own padding and its own heading size, which is why no two of
 * them lined up and why the short ones were padded out with a screenful of
 * nothing.
 *
 * `tone="primary"` is for the parts painted in the brand colour. It carries
 * `text-primary-foreground` with it: without that the headings inside a purple
 * band inherited the page foreground and came out near-black on purple.
 */
export const Section = ({
	children,
	className,
	id,
	tone = "default",
}: {
	children: ReactNode;
	className?: string;
	id: string;
	tone?: "default" | "primary";
}) => (
	<section
		className={cn(
			// The header is fixed, so an anchor has to stop short of it.
			"scroll-mt-24 py-20 tablet:py-28",
			tone === "primary" && "bg-primary text-primary-foreground",
			className,
		)}
		id={id}
	>
		<div className="container">{children}</div>
	</section>
);

/**
 * The title of a section. Only the hero carries an `h1`; everything below it
 * is an `h2`, which is what a page with one subject is supposed to look like.
 */
export const SectionHeading = ({
	description,
	question,
	title,
	tone = "default",
}: {
	description?: ReactNode;
	question: ReactNode;
	title: ReactNode;
	tone?: "default" | "primary";
}) => (
	<MotionDiv className="mb-12 text-center tablet:text-start">
		<h2 className="text-balance font-bold text-4xl tablet:text-5xl desktop:text-6xl">
			{title}
			<span className={cn(tone === "primary" ? "text-thirdly" : "text-primary")}>.</span>
		</h2>
		<p
			className={cn(
				"mt-2 italic",
				tone === "primary" ? "text-primary-foreground/90" : "text-primary",
			)}
		>
			{question}
		</p>
		{description && (
			<p
				className={cn(
					"mt-6 max-w-3xl text-pretty",
					tone === "primary" ? "text-primary-foreground/90" : "text-muted-foreground",
				)}
			>
				{description}
			</p>
		)}
	</MotionDiv>
);
