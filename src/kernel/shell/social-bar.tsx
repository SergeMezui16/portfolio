import { CheckIcon, PlusIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type PointerEvent, useEffect, useId, useState } from "react";
import { useIntlayer } from "react-intlayer";
import { cn } from "#/lib/utils";
import { SOCIAL_LINKS, type SocialLink } from "./social";

/**
 * The social links, as a dock in the bottom right corner rather than a row
 * pinned across the foot of every page. The old bar needed a scrim to stop it
 * sitting on the last line of text, and it still took a strip of every screen
 * for five links nobody was looking for.
 *
 * Closed, it is one button. Open, it fans the links out and dims the page
 * behind them, which is the only moment the blur exists.
 *
 * A pointer that can hover opens it by hovering; everything else opens it by
 * tapping. The decision is made per event from `pointerType` rather than from
 * a window width, so it is right on a laptop with a touchscreen and it does
 * not depend on anything measured after hydration.
 */
export const SocialBar = () => {
	const [open, setOpen] = useState(false);
	const content = useIntlayer("app");
	const panelId = useId();

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	const hoverOnly = (next: boolean) => (event: PointerEvent) => {
		if (event.pointerType === "mouse") setOpen(next);
	};

	return (
		<>
			<AnimatePresence>
				{open && (
					<motion.div
						animate={{ opacity: 1 }}
						aria-hidden="true"
						className="fixed inset-0 z-30 bg-background/50 backdrop-blur-sm"
						exit={{ opacity: 0 }}
						initial={{ opacity: 0 }}
						onClick={() => setOpen(false)}
						transition={{ duration: 0.2 }}
					/>
				)}
			</AnimatePresence>

			<div
				className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3"
				onPointerEnter={hoverOnly(true)}
				onPointerLeave={hoverOnly(false)}
			>
				<AnimatePresence>
					{open && (
						<motion.ul
							className="flex flex-col items-end gap-3"
							exit={{ opacity: 0 }}
							id={panelId}
							key="links"
						>
							{SOCIAL_LINKS.map((link, index) => (
								<SocialEntry
									index={index}
									key={link.key}
									link={link}
									onDone={() => setOpen(false)}
								/>
							))}
						</motion.ul>
					)}
				</AnimatePresence>

				<button
					aria-controls={panelId}
					aria-expanded={open}
					aria-label={content.social.label.value}
					className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-1 ring-border transition-[box-shadow,rotate] duration-200 ease-out hover:shadow-xl"
					// A mouse has already opened it by arriving, so acting on its
					// click would close what the hover just opened. What is left
					// is a keyboard, where Enter and Space fire a click with no
					// coordinates behind it, and a pointer that cannot hover.
					onClick={(event) => {
						const keyboard = event.detail === 0;
						const taps = !window.matchMedia("(hover: hover)").matches;
						if (keyboard || taps) setOpen((was) => !was);
					}}
					type="button"
				>
					<PlusIcon className={cn("size-6 transition-rotate duration-200", open && "rotate-45")} />
				</button>
			</div>
		</>
	);
};

/** One link in the dock: a chip in the service's colour and its name beside it. */
const SocialEntry = ({
	index,
	link,
	onDone,
}: {
	index: number;
	link: SocialLink;
	onDone: () => void;
}) => {
	const still = useReducedMotion();
	const content = useIntlayer("app");
	const [copied, setCopied] = useState(false);
	const Icon = link.icon;

	const chip = (
		<span
			className="flex size-11 shrink-0 items-center justify-center rounded-full text-white shadow-md ring-1 ring-border"
			style={{ backgroundColor: link.brand }}
		>
			{copied ? <CheckIcon className="size-5" /> : <Icon className="size-5" />}
		</span>
	);

	const name = (
		<span className="rounded-full bg-card px-3 py-1 text-card-foreground text-sm shadow-md ring-1 ring-border">
			{copied ? content.social.copied : link.label}
		</span>
	);

	return (
		<motion.li
			animate={{ opacity: 1, y: 0 }}
			className="flex items-center gap-2"
			initial={{ opacity: 0, y: still ? 0 : 12 }}
			transition={{ delay: still ? 0 : index * 0.04, duration: 0.2 }}
		>
			{link.href ? (
				<a
					className="flex items-center gap-2"
					href={link.href}
					onClick={onDone}
					rel="noopener noreferrer"
					target={link.href.startsWith("http") ? "_blank" : undefined}
					title={link.label}
				>
					{name}
					{chip}
				</a>
			) : (
				<button
					className="flex cursor-pointer items-center gap-2"
					onClick={async () => {
						if (!link.copy) return;
						await navigator.clipboard.writeText(link.copy);
						setCopied(true);
						setTimeout(() => setCopied(false), 2000);
					}}
					title={link.copy}
					type="button"
				>
					{name}
					{chip}
				</button>
			)}
		</motion.li>
	);
};
