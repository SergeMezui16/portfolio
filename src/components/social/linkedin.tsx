import type { IconProps } from "../icons";

/**
 * Glyphs only. These used to carry their own anchor, their own size and their
 * own round purple chip, which meant the href and the colour of a link lived
 * in a file of path data. The links and their brand colours are a table in
 * `src/kernel/shell/social.ts` now, and these draw a shape in `currentColor`.
 */
export const LinkedInIcon = (props: IconProps) => (
	<svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" {...props}>
		<title>LinkedIn</title>
		<path d="M20,20 L16,20 L16,13.001 C16,11.081 15.153,10.01 13.634,10.01 C11.981,10.01 11,11.126 11,13.001 L11,20 L7,20 L7,7 L11,7 L11,8.462 C11,8.462 12.255,6.26 15.083,6.26 C17.912,6.26 20,7.986 20,11.558 L20,20 Z M2.442,4.921 C1.093,4.921 0,3.819 0,2.46 C0,1.102 1.093,0 2.442,0 C3.79,0 4.883,1.102 4.883,2.46 C4.884,3.819 3.79,4.921 2.442,4.921 Z M0,20 L5,20 L5,7 L0,7 Z" />
	</svg>
);
