import {
	AppWindowIcon,
	type LucideIcon,
	PaletteIcon,
	PointerIcon,
	ServerIcon,
	UsersIcon,
	WebcamIcon,
} from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { Section, SectionHeading } from "./section";

export const ServicesSection = () => {
	const t = useIntlayer("service");

	const data: { id: string; title: string; icon: LucideIcon; content: string }[] = [
		{
			id: "1",
			title: t.services.design.title.value,
			icon: WebcamIcon,
			content: t.services.design.description.value,
		},
		{
			id: "2",
			title: t.services.website.title.value,
			icon: AppWindowIcon,
			content: t.services.website.description.value,
		},
		{
			id: "3",
			title: t.services.api.title.value,
			icon: ServerIcon,
			content: t.services.api.description.value,
		},
		{
			id: "4",
			title: t.services.site.title.value,
			icon: PaletteIcon,
			content: t.services.site.description.value,
		},
		{
			id: "5",
			title: t.services.showcase.title.value,
			icon: PointerIcon,
			content: t.services.showcase.description.value,
		},
		{
			id: "6",
			title: t.services.team.title.value,
			icon: UsersIcon,
			content: t.services.team.description.value,
		},
	];

	return (
		<Section id="service">
			<SectionHeading description={t.description} question={t.question} title={t.title} />
			<div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
				{data.map(({ title, content, id, icon: Icon }) => (
					/*
					 * These cards are not links, so they carry no pointer cursor
					 * and no hover that promises one. The border lifting to the
					 * brand colour is enough to say the grid is alive.
					 */
					<MotionDiv
						className="flex gap-4 rounded-lg border bg-card p-5 shadow-xs transition-[border-color,box-shadow] duration-200 ease-out hover:border-primary/60 hover:shadow-md"
						key={id}
					>
						<Icon className="mt-1 size-8 shrink-0 stroke-1 text-primary" />
						<div className="flex flex-col gap-2">
							<h3 className="font-bold text-lg">{title}</h3>
							<p className="text-muted-foreground text-sm leading-relaxed">{content}</p>
						</div>
					</MotionDiv>
				))}
			</div>
		</Section>
	);
};
