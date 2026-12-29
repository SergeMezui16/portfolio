import { motion } from "motion/react";
import type { ComponentProps } from "react";

/**
 * The scroll reveal the whole site shares: everything starts a little low and
 * transparent, and settles when it comes into view. Having it in one place is
 * what keeps a dozen sections moving the same way.
 */
const REVEAL = {
	initial: { opacity: 0, y: 55 },
	whileInView: { opacity: 1, y: 0 },
} as const;

export type MotionDivProps = ComponentProps<typeof motion.div>;

export const MotionDiv = (props: MotionDivProps) => <motion.div {...REVEAL} {...props} />;

export type MotionSpanProps = ComponentProps<typeof motion.span>;

export const MotionSpan = (props: MotionSpanProps) => <motion.span {...REVEAL} {...props} />;
