import type { FunctionComponent } from "react";
import {
	GitHubIcon,
	GmailIcon,
	type IconProps,
	LinkedInIcon,
	TwitterXIcon,
	WeChatIcon,
} from "#/components/social";

export interface SocialLink {
	key: string;
	label: string;
	/** Where the link goes. An entry without one carries `copy` instead. */
	href?: string;
	/**
	 * For an account that has no address a browser can open. A WeChat id is
	 * not a URL and `weixin://` does nothing on a desktop, so the control
	 * hands the id to the clipboard and says it did.
	 */
	copy?: string;
	icon: FunctionComponent<IconProps>;
	/**
	 * The service's own colour, not a theme colour. The rest of the interface
	 * takes its colours from tokens, and these are the exception: a brand mark
	 * is recognised by its colour, so LinkedIn blue has to be LinkedIn blue in
	 * both themes. They are held here and nowhere else.
	 */
	brand: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
	{
		key: "linkedin",
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/serge-mezui-127b87276",
		icon: LinkedInIcon,
		brand: "#0A66C2",
	},
	{
		key: "github",
		label: "GitHub",
		href: "https://github.com/SergeMezui16",
		icon: GitHubIcon,
		brand: "#181717",
	},
	{
		key: "x",
		label: "X",
		href: "https://twitter.com/serge_mezui",
		icon: TwitterXIcon,
		brand: "#000000",
	},
	{
		key: "wechat",
		label: "WeChat",
		copy: "wxid_xwniarpoym6c22",
		icon: WeChatIcon,
		brand: "#07C160",
	},
	{
		key: "gmail",
		label: "Email",
		href: "mailto:sergemezui.dev@gmail.com",
		icon: GmailIcon,
		brand: "#EA4335",
	},
];
