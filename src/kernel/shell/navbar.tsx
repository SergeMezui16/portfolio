import { AlignRightIcon, XIcon } from "lucide-react";
import { useToggle } from "usehooks-ts";
import { MotionDiv } from "#/components/motion";
import { useDeviceType } from "#/hooks/use-device-type";
import { LocaleSelect } from "#/kernel/i18n";
import { ModeToggle } from "#/kernel/theme";
import { cn } from "#/lib/utils";
import { Menu } from "./menu";

/**
 * The navigation, in its two shapes. On a phone the menu is a full-screen
 * overlay and the language shows as a flag alone; everywhere else both
 * controls sit in the header beside the links.
 */
export const Navbar = () => {
	const type = useDeviceType();
	const [open, toggleOpen] = useToggle(false);

	if (type === "mobile") {
		return (
			<>
				<div className={cn("absolute top-0 right-14 z-50 m-6", open && "hidden")}>
					<LocaleSelect compact />
				</div>
				<button
					aria-expanded={open}
					aria-label="Menu"
					className="absolute top-0 right-0 z-50 m-6 cursor-pointer transition-all"
					onClick={toggleOpen}
					type="button"
				>
					{open ? <XIcon /> : <AlignRightIcon />}
				</button>
				{open && (
					<div className="absolute top-0 right-0 flex h-screen w-screen flex-col items-center justify-center bg-background p-10 tablet:hidden">
						<Menu onNavigate={toggleOpen} />
						<MotionDiv className="mt-10 flex gap-2">
							<LocaleSelect />
							<ModeToggle />
						</MotionDiv>
					</div>
				)}
			</>
		);
	}

	return (
		<MotionDiv className="flex gap-8">
			<Menu />
			<div className="flex gap-2">
				<LocaleSelect />
				<ModeToggle />
			</div>
		</MotionDiv>
	);
};
