import { CogIcon, Layers3Icon, LayoutIcon, type LucideIcon, ServerIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { cn } from "#/lib/utils";
import { Section, SectionHeading } from "./section";

export const SkillsSection = () => {
	const t = useIntlayer("skill");

	const data: { title: string; description: string; icon: LucideIcon; technos: string[] }[] = [
		{
			title: t.skills.design.title.value,
			description: t.skills.design.description.value,
			icon: Layers3Icon,
			technos: ["Figma", "Adobe XD"],
		},
		{
			title: t.skills.backend.title.value,
			description: t.skills.backend.description.value,
			icon: ServerIcon,
			technos: ["Symfony", "API Platform", "Adonis JS", "Node JS"],
		},
		{
			title: t.skills.frontend.title.value,
			description: t.skills.frontend.description.value,
			icon: LayoutIcon,
			technos: ["Next JS", "React JS", "Vanilla Javascript", "Tailwind", "TypeScript"],
		},
		{
			title: t.skills.others.title.value,
			description: t.skills.others.description.value,
			icon: CogIcon,
			technos: ["GitHub & Git", "Linux", "Apache Server", "Java"],
		},
	];

	return (
		<Section id="skill">
			<SectionHeading description={t.description} question={t.question} title={t.title} />
			<MotionDiv className="flex flex-col overflow-hidden rounded-lg border bg-card tablet:flex-row">
				{data.map(({ icon: Icon, technos, title, description }, i) => (
					<div
						className={cn(
							"flex w-full flex-col items-center gap-3 p-6 text-center",
							i !== 0 && "border-t tablet:border-t-0 tablet:border-l",
						)}
						key={title}
					>
						<div className="flex size-16 items-center justify-center rounded-full bg-thirdly text-thirdly-foreground">
							<Icon className="size-8 stroke-1" />
						</div>
						<h3 className="font-bold text-2xl">
							{title}
							<span className="text-primary">.</span>
						</h3>
						<p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
						<h4 className="mt-2 font-bold text-primary text-sm uppercase tracking-wide">
							{t.techno}
						</h4>
						<ul className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-sm">
							{technos.map((tech) => (
								<li className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground" key={tech}>
									{tech}
								</li>
							))}
						</ul>
					</div>
				))}
			</MotionDiv>
		</Section>
	);
};
