import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";

/**
 * The scroll reveal the whole site shares: everything starts a little low and
 * transparent, and settles when it comes into view. Having it in one place is
 * what keeps a dozen sections moving the same way.
 *
 * Three things matter here. It plays `once`, because replaying on every pass
 * made scrolling back up feel like the page was rebuilding itself. The curve
 * is the site's own `ease-out` rather than motion's default spring, so the CSS
 * and the JavaScript agree. And when the reader has asked for less motion the
 * travel goes away while the fade stays, which is what says an element has
 * arrived.
 */
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function useReveal() {
	const still = useReducedMotion();

	return {
		initial: { opacity: 0, y: still ? 0 : 32 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.15 },
		transition: { duration: 0.45, ease: EASE_OUT },
	} as const;
}

export type MotionDivProps = ComponentProps<typeof motion.div>;

export const MotionDiv = (props: MotionDivProps) => <motion.div {...useReveal()} {...props} />;

export type MotionSpanProps = ComponentProps<typeof motion.span>;

export const MotionSpan = (props: MotionSpanProps) => <motion.span {...useReveal()} {...props} />;
