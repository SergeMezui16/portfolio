import logo from "#/assets/img/photo-2026.webp";
import { LocalizedLink } from "#/kernel/i18n";
import { Navbar } from "./navbar";
import { Wordmark } from "./wordmark";

/*
 * The blur is a layer inside the header rather than a class on it. On the
 * header itself, `backdrop-filter` makes the element the containing block for
 * every `fixed` descendant, and the open mobile menu then covers the header
 * strip instead of the screen.
 */
export const Header = () => (
	<header className="fixed z-40 w-full">
		<div aria-hidden="true" className="absolute inset-0 backdrop-blur-lg" />
		<div className="container relative flex items-center justify-between gap-4 py-4">
			<LocalizedLink className="z-50 flex shrink-0 items-center gap-3" to="/">
				<img
					alt="Serge Mezui"
					className="size-9 rounded-full object-cover tablet:size-11"
					height={44}
					src={logo}
					width={44}
				/>
				<Wordmark />
			</LocalizedLink>
			<Navbar />
		</div>
	</header>
);
