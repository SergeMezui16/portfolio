import { AlignRightIcon, XIcon } from "lucide-react";
import { useIntlayer, useLocale } from "react-intlayer";
import { useToggle } from "usehooks-ts";
import { FlagEn, FlagFr } from "#/components/flags";
import { MotionDiv } from "#/components/motion";
import { useDeviceType } from "#/hooks/use-device-type";
import { LocaleSelect } from "#/kernel/i18n";
import { ModeToggle } from "#/kernel/theme";
import { cn } from "#/lib/utils";
import { Menu } from "./menu";

/**
 * The navigation, in its two shapes. On a phone the menu is a full-screen
 * overlay and the language is a single flag you tap; everywhere else both
 * controls sit in the header beside the links.
 */
export const Navbar = () => {
	const type = useDeviceType();
	const [open, toggleOpen] = useToggle(false);

	if (type === "mobile") {
		return (
			<>
				<div className={cn("absolute top-0 right-10 z-50 m-6", open && "hidden")}>
					<LocaleToggle />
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

/**
 * The phone's language control: one tap, two languages. It stays a toggle
 * rather than a select because at that width the select's popover covers the
 * page it is meant to translate.
 */
const LocaleToggle = () => {
	const { locale, setLocale } = useLocale();
	const content = useIntlayer("app");
	const Flag = locale === "fr" ? FlagFr : FlagEn;

	return (
		<button
			className="flex cursor-pointer items-center justify-start pb-2 font-thin text-xl"
			onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
			title={content.languages.switch_lang.value}
			type="button"
		>
			<Flag className="w-6" />
		</button>
	);
};
