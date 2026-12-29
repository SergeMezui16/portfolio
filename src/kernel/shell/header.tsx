import logo from "#/assets/img/logo.jpg";
import { LocalizedLink } from "#/kernel/i18n";
import { Navbar } from "./navbar";
import { Wordmark } from "./wordmark";

export const Header = () => (
	<header className="fixed z-40 w-full backdrop-blur-lg">
		<div className="container flex justify-between py-5">
			<div className="z-50">
				<LocalizedLink className="flex items-center justify-start gap-4" to="/">
					<img
						alt="Serge Mezui"
						className="h-7.5 w-7.5 rounded-full tablet:h-[45px] tablet:w-[45px]"
						height={45}
						src={logo}
						width={45}
					/>
					<Wordmark />
				</LocalizedLink>
			</div>
			<Navbar />
		</div>
	</header>
);
