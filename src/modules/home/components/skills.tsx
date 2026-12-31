import {
	BrainIcon,
	CompassIcon,
	LayoutIcon,
	type LucideIcon,
	ServerIcon,
	ShapesIcon,
} from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { Section, SectionHeading } from "./section";

/**
 * Five areas, in the order they matter to the work. Design is gone: it was a
 * claim about mock-up tools rather than a skill anyone hires me for.
 *
 * The row of flush panels became a grid of cards once there were five of
 * them. Five equal columns put three words on each line at laptop width.
 */
export const SkillsSection = () => {
	const t = useIntlayer("skill");

	const data: { title: string; description: string; icon: LucideIcon; technos: string[] }[] = [
		{
			title: t.skills.architecture.title.value,
			description: t.skills.architecture.description.value,
			icon: ShapesIcon,
			technos: ["DDD", "CQRS", "Deptrac", "Docker", "Caddy"],
		},
		{
			title: t.skills.backend.title.value,
			description: t.skills.backend.description.value,
			icon: ServerIcon,
			technos: ["PHP", "Symfony", "API Platform", "Node", "SQL"],
		},
		{
			title: t.skills.frontend.title.value,
			description: t.skills.frontend.description.value,
			icon: LayoutIcon,
			technos: ["React", "React Native", "TanStack", "Next JS", "Tailwind", "TypeScript"],
		},
		{
			title: t.skills.analysis.title.value,
			description: t.skills.analysis.description.value,
			icon: CompassIcon,
			technos: ["Event storming", "UML", "Specifications"],
		},
		{
			title: t.skills.others.title.value,
			description: t.skills.others.description.value,
			icon: BrainIcon,
			technos: ["AI", "Git", "Linux", "CI"],
		},
	];

	return (
		<Section id="skill">
			<SectionHeading description={t.description} question={t.question} title={t.title} />
			<div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
				{data.map(({ icon: Icon, technos, title, description }) => (
					<MotionDiv
						className="flex flex-col gap-3 rounded-lg border bg-card p-6 shadow-xs transition-[border-color,box-shadow] duration-200 ease-out hover:border-primary/60 hover:shadow-md"
						key={title}
					>
						<div className="flex size-12 items-center justify-center rounded-full bg-thirdly text-thirdly-foreground">
							<Icon className="size-6 stroke-1" />
						</div>
						<h3 className="font-bold text-xl">
							{title}
							<span className="text-primary">.</span>
						</h3>
						<p className="flex-1 text-muted-foreground text-sm leading-relaxed">{description}</p>
						<h4 className="sr-only">{t.techno}</h4>
						<ul className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
							{technos.map((tech) => (
								<li className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground" key={tech}>
									{tech}
								</li>
							))}
						</ul>
					</MotionDiv>
				))}
			</div>
		</Section>
	);
};
