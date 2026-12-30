import type { IconProps } from "#/components/icons";

/**
 * Drawn by hand rather than traced, because the five stars of the Chinese flag
 * have to keep their geometry to read at 24 px: the four small ones point at
 * the large one, and a generic trace loses that.
 */
export const FlagZh = (props: IconProps) => (
	<svg
		{...props}
		viewBox="0 0 36 36"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		role="img"
		preserveAspectRatio="xMidYMid meet"
	>
		<path
			fill="#EE1C25"
			d="M36 27a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v18z"
		/>
		<g fill="#FFDE00">
			<polygon points="6.00,7.90 6.81,10.39 9.42,10.39 7.31,11.92 8.12,14.41 6.00,12.88 3.88,14.41 4.69,11.92 2.58,10.39 5.19,10.39" />
			<polygon points="10.95,8.28 11.52,7.58 11.03,6.81 11.88,7.14 12.45,6.43 12.40,7.34 13.25,7.66 12.37,7.90 12.32,8.81 11.83,8.05" />
			<polygon points="13.16,10.39 13.98,9.98 13.84,9.08 14.48,9.73 15.29,9.32 14.87,10.13 15.51,10.77 14.62,10.63 14.20,11.43 14.06,10.54" />
			<polygon points="13.21,13.73 14.11,13.72 14.38,12.85 14.68,13.71 15.58,13.70 14.86,14.24 15.15,15.10 14.41,14.58 13.68,15.12 13.95,14.25" />
			<polygon points="11.06,15.88 11.89,16.23 12.49,15.55 12.41,16.45 13.25,16.81 12.36,17.01 12.28,17.92 11.81,17.14 10.93,17.35 11.52,16.66" />
		</g>
	</svg>
);
