import { ExternalLinkIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { Button } from "#/components/ui/button";
import { Section, SectionHeading } from "./section";

export const ProjectsSection = () => {
	const t = useIntlayer("project");

	const data = [
		{
			name: t.projects.transitup.name.value,
			description: t.projects.transitup.description.value,
			technos: ["PHP", "Javascript", "SQL"],
			link: "https://transit-up.com",
			image: "/images/transit-up.png",
		},
		{
			name: t.projects.spacecoder.name.value,
			description: t.projects.spacecoder.description.value,
			technos: ["PHP", "Javascript", "SQL"],
			image: "/images/spacecoder.png",
		},
		{
			name: t.projects.servant.name.value,
			description: t.projects.servant.description.value,
			technos: ["Symfony", "Tailwind", "SQL"],
			image: "/images/servant.png",
		},
		{
			name: t.projects.spacecoderapi.name.value,
			description: t.projects.spacecoderapi.description.value,
			technos: ["PHP", "Open API", "Swagger UI"],
			image: "/images/spacecoder-api.png",
		},
		{
			name: t.projects.akomaserver.name.value,
			description: t.projects.akomaserver.description.value,
			technos: ["TypeScript", "Next JS", "PHP", "SQL", "React"],
			image: "/images/akoma-server.png",
		},
	] satisfies {
		name: string;
		description: string;
		link?: string;
		technos: string[];
		image: string;
	}[];

	return (
		<Section id="project" tone="primary">
			<SectionHeading question={t.question} title={t.title} tone="primary" />
			{/*
			 * The description and the link used to live in an overlay that only
			 * appeared on hover, which meant a phone could neither read the one
			 * nor reach the other. They are part of the card now.
			 */}
			<div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
				{data.map((project) => (
					<MotionDiv
						className="flex flex-col overflow-hidden rounded-lg bg-card text-card-foreground shadow-sm"
						key={project.name}
					>
						<img
							alt={project.name}
							className="aspect-video w-full border-b object-cover"
							loading="lazy"
							src={project.image}
						/>
						<div className="flex flex-1 flex-col gap-3 p-5">
							<h3 className="font-bold text-lg">{project.name}</h3>
							<p className="flex-1 text-muted-foreground text-sm leading-relaxed">
								{project.description}
							</p>
							<ul className="flex flex-wrap gap-1.5">
								{project.technos.map((tech) => (
									<li
										className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground text-xs"
										key={tech}
									>
										{tech}
									</li>
								))}
							</ul>
							{project.link && (
								<Button asChild className="mt-1 self-start" size="sm">
									<a href={project.link} rel="noopener noreferrer" target="_blank">
										{t.visit} <ExternalLinkIcon className="size-3.5 stroke-1" />
									</a>
								</Button>
							)}
						</div>
					</MotionDiv>
				))}
			</div>
		</Section>
	);
};
