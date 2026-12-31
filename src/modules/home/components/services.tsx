import { CompassIcon, HammerIcon, type LucideIcon, UsersIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { Section, SectionHeading } from "./section";

/**
 * Three ways to work with me, not six restatements of "I make websites". The
 * previous six cards all described the same job from a slightly different
 * angle, which told a visitor nothing about what they could actually ask for.
 */
export const ServicesSection = () => {
	const t = useIntlayer("service");

	const data: { id: string; title: string; icon: LucideIcon; content: string }[] = [
		{
			id: "build",
			title: t.services.build.title.value,
			icon: HammerIcon,
			content: t.services.build.description.value,
		},
		{
			id: "lead",
			title: t.services.lead.title.value,
			icon: UsersIcon,
			content: t.services.lead.description.value,
		},
		{
			id: "advise",
			title: t.services.advise.title.value,
			icon: CompassIcon,
			content: t.services.advise.description.value,
		},
	];

	return (
		<Section id="service">
			<SectionHeading description={t.description} question={t.question} title={t.title} />
			<div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
				{data.map(({ title, content, id, icon: Icon }) => (
					/*
					 * These cards are not links, so they carry no pointer cursor
					 * and no hover that promises one. The border lifting to the
					 * brand colour is enough to say the grid is alive.
					 */
					<MotionDiv
						className="flex flex-col gap-4 rounded-lg border bg-card p-6 shadow-xs transition-[border-color,box-shadow] duration-200 ease-out hover:border-primary/60 hover:shadow-md"
						key={id}
					>
						<div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
							<Icon className="size-6 stroke-1" />
						</div>
						<h3 className="text-balance font-bold text-xl">{title}</h3>
						<p className="text-muted-foreground text-sm leading-relaxed">{content}</p>
					</MotionDiv>
				))}
			</div>
		</Section>
	);
};
