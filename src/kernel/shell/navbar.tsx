import { AlignRightIcon, XIcon } from "lucide-react";
import { useToggle } from "usehooks-ts";
import { LocaleSelect } from "#/kernel/i18n";
import { ModeToggle } from "#/kernel/theme";
import { Menu } from "./menu";

/**
 * The navigation. One row at every width, with the two controls at its right
 * end and the burger after them on a phone.
 *
 * It used to branch on a device type measured from the window after mount,
 * and to place the language control by hand at `right-14` so it would miss
 * the burger. Both shapes are rendered now and the breakpoint decides, so
 * nothing moves between the server's markup and the first paint, and the
 * controls line up because they are in the same flex row.
 *
 * The open menu is `fixed` and relies on the header carrying no
 * `backdrop-filter` of its own: that property makes an element the containing
 * block for its fixed descendants, and `inset-0` would then resolve against
 * the header's own strip rather than the viewport. The blur is a layer inside
 * the header instead.
 */
export const Navbar = () => {
	const [open, toggleOpen] = useToggle(false);

	return (
		<>
			<nav className="z-50 flex items-center gap-2 tablet:gap-8">
				<div className="hidden tablet:block">
					<Menu />
				</div>
				<div className="flex items-center gap-2">
					<LocaleSelect />
					<ModeToggle />
					<button
						aria-expanded={open}
						aria-label="Menu"
						className="flex size-9 cursor-pointer items-center justify-center rounded-md border tablet:hidden"
						onClick={toggleOpen}
						type="button"
					>
						{open ? <XIcon className="size-5" /> : <AlignRightIcon className="size-5" />}
					</button>
				</div>
			</nav>
			{open && (
				<div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-background p-10 tablet:hidden">
					<Menu onNavigate={toggleOpen} />
				</div>
			)}
		</>
	);
};
