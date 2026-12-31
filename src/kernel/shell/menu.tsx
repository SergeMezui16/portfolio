import { useIntlayer } from "react-intlayer";
import { MotionSpan } from "#/components/motion";
import { LocalizedLink, type To } from "#/kernel/i18n";

interface MenuLink {
	key: string;
	label: React.ReactNode;
	to: To;
	hash?: string;
}

/**
 * The site's navigation. Two of these entries are sections of the home page
 * rather than pages of their own, which is why they carry a hash: the reader
 * does not care about the distinction and should not have to.
 */
export const Menu = ({ onNavigate }: { onNavigate?: () => void }) => {
	const content = useIntlayer("app");

	const links: MenuLink[] = [
		{ key: "home", label: content.links.home, to: "/" },
		{ key: "blog", label: content.links.blog, to: "/blog" },
		{ key: "cv", label: content.links.cv, to: "/cv" },
		{ key: "contact", label: content.links.contact, to: "/", hash: "contact" },
	];

	return (
		<ul className="flex flex-col items-center gap-8 text-4xl tablet:flex-row tablet:text-2xl">
			{links.map((link) => (
				<li className="group" key={link.key}>
					<MotionSpan className="flex flex-col items-center tablet:items-start">
						<LocalizedLink
							activeOptions={{ exact: true, includeHash: true }}
							activeProps={{ className: "text-primary" }}
							className="font-euro-stile font-thin"
							hash={link.hash}
							onClick={onNavigate}
							to={link.to}
						>
							{link.label}
						</LocalizedLink>
						{/* The underline grows on hover; it is decoration, so it is hidden on
						    a phone, where there is no hover to grow it. */}
						<span className="hidden h-1 w-0 rounded-full bg-primary opacity-0 transition-[width,opacity] duration-200 ease-out tablet:inline group-hover:w-3/4 group-hover:opacity-100" />
					</MotionSpan>
				</li>
			))}
		</ul>
	);
};
