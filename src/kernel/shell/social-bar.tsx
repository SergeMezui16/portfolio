import { GitHubIcon, GmailIcon, LinkedInIcon, TwitterXIcon } from "#/components/social";

/**
 * The social links, pinned to the bottom of every page. The scrim is what
 * makes that possible: without it the icons sat straight on top of whatever
 * line of text happened to be at the foot of the viewport.
 *
 * The glyph sizes are set here rather than per icon, because each component
 * spreads its props onto its `<svg>` and they had drifted apart.
 */
export const SocialBar = () => (
	<div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center bg-gradient-to-t from-background via-background/85 to-transparent pt-10 pb-3">
		<nav aria-label="Social links" className="pointer-events-auto flex gap-4">
			<LinkedInIcon className="size-6" />
			<TwitterXIcon className="size-6" />
			<GmailIcon className="size-6" />
			<GitHubIcon className="size-6" />
		</nav>
	</div>
);
