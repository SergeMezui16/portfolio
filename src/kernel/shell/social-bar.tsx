import { MotionDiv } from "#/components/motion";
import { GitHubIcon, GmailIcon, LinkedInIcon, TwitterXIcon } from "#/components/social";

/** The social links, pinned to the bottom of every page. */
export const SocialBar = () => (
	<MotionDiv className="fixed bottom-0 z-20 flex w-full items-center justify-center py-2">
		<nav aria-label="Social links" className="flex gap-5">
			<LinkedInIcon className="w-6" />
			<TwitterXIcon className="w-8" />
			<GmailIcon />
			<GitHubIcon />
		</nav>
	</MotionDiv>
);
