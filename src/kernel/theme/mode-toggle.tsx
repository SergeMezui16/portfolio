import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { Button } from "#/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu";
import { useTheme } from "./theme-provider";

/** The light / dark / system control, in the header beside the language. */
export const ModeToggle = () => {
	const { theme, setTheme } = useTheme();
	const content = useIntlayer("app");

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button aria-label={content.theme.label.value} size="icon" variant="outline">
					<SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
					<MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuItem data-active={theme === "light"} onClick={() => setTheme("light")}>
					<SunIcon className="h-4 w-4" /> {content.theme.light}
				</DropdownMenuItem>
				<DropdownMenuItem data-active={theme === "dark"} onClick={() => setTheme("dark")}>
					<MoonIcon className="h-4 w-4" /> {content.theme.dark}
				</DropdownMenuItem>
				<DropdownMenuItem data-active={theme === "system"} onClick={() => setTheme("system")}>
					<MonitorIcon className="h-4 w-4" /> {content.theme.system}
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
