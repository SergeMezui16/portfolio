import {
	ContactIcon,
	FlagIcon,
	type LucideIcon,
	MailIcon,
	MapPinIcon,
	PhoneIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { useIntlayer, useLocale } from "react-intlayer";
import { FlagGa } from "#/components/flags";
import { MotionDiv } from "#/components/motion";
import { gabonWikiUrl, resumeUrl } from "#/kernel/config";
import { Section, SectionHeading } from "./section";

/**
 * One contact. The icon, the label and the value were repeated five times with
 * small differences between them, including a hard-coded white that the dark
 * theme had no say in.
 */
const Detail = ({
	children,
	icon: Icon,
	label,
}: {
	children: ReactNode;
	icon: LucideIcon;
	label: ReactNode;
}) => (
	<MotionDiv className="flex items-center gap-4">
		<Icon className="size-9 shrink-0 stroke-1" />
		<div className="flex min-w-0 flex-col">
			<h3 className="text-xl">{label}</h3>
			<div className="text-primary-foreground/90">{children}</div>
		</div>
	</MotionDiv>
);

export const ContactSection = () => {
	const t = useIntlayer("contact");
	const { locale } = useLocale();

	return (
		<Section id="contact" tone="primary">
			<SectionHeading question={t.question} title={t.title} tone="primary" />
			<div className="grid grid-cols-1 gap-8 tablet:grid-cols-2 desktop:grid-cols-4">
				<Detail icon={PhoneIcon} label={t.phone}>
					<a className="font-mono hover:underline" href="tel:+24177834910">
						+241 77 83 49 10
					</a>
				</Detail>
				<Detail icon={MailIcon} label={t.email}>
					<a className="break-all hover:underline" href="mailto:sergemezui.dev@gmail.com">
						sergemezui.dev@gmail.com
					</a>
				</Detail>
				<Detail icon={MapPinIcon} label={t.location}>
					Libreville, Gabon
				</Detail>
				<Detail icon={FlagIcon} label={t.country}>
					<a
						className="flex items-center gap-2 hover:underline"
						href={gabonWikiUrl(locale)}
						rel="noopener noreferrer"
						target="_blank"
					>
						<FlagGa className="w-6" /> {t.from}
					</a>
				</Detail>
			</div>
			<div className="mt-12 flex justify-center">
				<Detail icon={ContactIcon} label={t.resume}>
					<a
						className="hover:underline"
						href={resumeUrl(locale)}
						rel="noopener noreferrer"
						target="_blank"
					>
						{t.open_resume}
					</a>
				</Detail>
			</div>
		</Section>
	);
};
