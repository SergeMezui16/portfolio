import { MaximizeIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import photo from "#/assets/img/photo-2026.webp";
import photoFull from "#/assets/img/photo-2026-full.webp";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "#/components/ui/dialog";

/**
 * The portrait, and the full frame behind a click. The page gets the cropped
 * 800 px version; the uncropped 1280 px one is only requested once the dialog
 * opens, because Radix mounts the content lazily.
 *
 * The badge is drawn at every width rather than on hover. A phone has no
 * hover, and a picture that does not say it opens is a picture nobody taps.
 */
export const Portrait = ({ name }: { name: string }) => {
	const t = useIntlayer("home");

	return (
		<Dialog>
			<DialogTrigger asChild>
				<button
					aria-label={t.photo.open.value}
					className="group relative cursor-pointer rounded-full"
					type="button"
				>
					<img
						alt={name}
						className="size-31 rounded-full object-cover shadow-lg shadow-primary/40 transition-transform duration-300 ease-out group-hover:scale-105 tablet:size-62 desktop:size-80"
						height={800}
						src={photo}
						width={800}
					/>
					<span className="absolute right-1 bottom-1 flex size-9 items-center justify-center rounded-full bg-card text-card-foreground shadow-md ring-1 ring-border tablet:right-3 tablet:bottom-3">
						<MaximizeIcon className="size-4 stroke-1" />
					</span>
				</button>
			</DialogTrigger>
			{/*
			 * The dialog carries the size, not the picture. Sizing the image
			 * instead does nothing: preflight gives every img `max-width:100%`,
			 * so it is clamped to a box that is itself being measured from it.
			 *
			 * The width is marked important because the vendored DialogContent
			 * carries `sm:max-w-lg`, and a plain utility here never beats a
			 * breakpoint-prefixed one. Answering with `sm:` would drag
			 * Tailwind's own breakpoints into a screen, which this project
			 * does not do.
			 *
			 * The picture is square, so the padding and the header are the
			 * only difference between its width and the height it needs.
			 */}
			<DialogContent className="w-[min(92vw,calc(86dvh-5rem))] max-w-[92vw]! gap-3 p-3 tablet:p-4">
				<DialogHeader>
					<DialogTitle className="text-base">{name}</DialogTitle>
				</DialogHeader>
				<img alt={name} className="w-full rounded-md" height={1280} src={photoFull} width={1280} />
			</DialogContent>
		</Dialog>
	);
};
