import { type SVGProps, useId } from "react";
import { cn } from "#/lib/utils";

export interface GridPatternProps extends SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
	x?: number;
	y?: number;
	/** Cells to fill in, as `[column, row]` pairs on the grid. */
	squares?: ReadonlyArray<readonly [number, number]>;
	strokeDasharray?: string;
}

/**
 * The faint grid behind every page. Its colour is a token rather than a grey
 * from the palette, so the dark theme gets a grid that belongs to it instead
 * of the same light grey at a lower opacity.
 *
 * Purely decorative, so it is hidden from assistive technology rather than
 * given a label nobody wants read out.
 */
export function GridPattern({
	width = 40,
	height = 40,
	x = -1,
	y = -1,
	strokeDasharray = "0",
	squares,
	className,
	...props
}: GridPatternProps) {
	const id = useId();

	return (
		<svg
			aria-hidden="true"
			className={cn(
				"pointer-events-none absolute inset-0 h-full w-full fill-grid stroke-grid",
				className,
			)}
			{...props}
		>
			<defs>
				<pattern height={height} id={id} patternUnits="userSpaceOnUse" width={width} x={x} y={y}>
					<path d={`M.5 ${height}V.5H${width}`} fill="none" strokeDasharray={strokeDasharray} />
				</pattern>
			</defs>
			<rect fill={`url(#${id})`} height="100%" strokeWidth={0} width="100%" />
			{squares && (
				<svg aria-hidden="true" className="overflow-visible" x={x} y={y}>
					{squares.map(([column, row]) => (
						<rect
							height={height - 1}
							key={`${column}-${row}`}
							strokeWidth="0"
							width={width - 1}
							x={column * width + 1}
							y={row * height + 1}
						/>
					))}
				</svg>
			)}
		</svg>
	);
}
