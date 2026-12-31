import { BookOpenIcon, ExternalLinkIcon } from "lucide-react";
import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { GitHubIcon } from "#/components/social";
import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "#/components/ui/dialog";
import { LocalizedLink } from "#/kernel/i18n";
import { cn } from "#/lib/utils";
import { Section, SectionHeading } from "./section";

type Status = "live" | "building" | "paused" | "left" | "private";

interface Project {
	key: string;
	name: string;
	summary: string;
	description: string;
	status: Status;
	technos: string[];
	github?: string;
	link?: string;
	image?: string;
	/** The slug of the article about it, where one is written. */
	article?: string;
}

/**
 * A status reads at a glance or it is decoration, so the five states map onto
 * three tones the theme already owns rather than five new colours: mint for
 * what is running, brand for what is being worked on, muted for what is not.
 */
const TONES: Record<Status, string> = {
	live: "bg-thirdly text-thirdly-foreground",
	building: "bg-primary/10 text-primary",
	paused: "bg-muted text-muted-foreground",
	left: "bg-muted text-muted-foreground",
	private: "bg-muted text-muted-foreground",
};

/**
 * What is running first, then what is being written, then what has stopped.
 * The list is sorted by this rather than written in order, so adding a
 * project is one entry and not a decision about where it goes.
 */
const ORDER: Record<Status, number> = {
	live: 0,
	building: 1,
	private: 2,
	paused: 3,
	left: 4,
};

export const ProjectsSection = () => {
	const t = useIntlayer("project");
	const p = t.projects;

	const data: Project[] = [
		{
			key: "akomaserver",
			article: "bounded-contexts-in-symfony",
			name: p.akomaserver.name.value,
			summary: p.akomaserver.summary.value,
			description: p.akomaserver.description.value,
			status: "private",
			technos: ["Symfony", "PHP", "React", "TypeScript", "Docker"],
			image: "/images/akoma-server.png",
		},
		{
			key: "blog",
			article: "why-tanstack-start",
			name: p.blog.name.value,
			summary: p.blog.summary.value,
			description: p.blog.description.value,
			status: "live",
			technos: ["TanStack Start", "React", "Tailwind", "intlayer"],
			github: "https://github.com/SergeMezui16/portfolio",
			link: "https://sergemezui.dev",
		},
		{
			key: "spotystats",
			article: "a-server-that-only-holds-a-secret",
			name: p.spotystats.name.value,
			summary: p.spotystats.summary.value,
			description: p.spotystats.description.value,
			status: "live",
			technos: ["React", "TanStack Query", "Spotify API", "Recharts"],
			github: "https://github.com/SergeMezui16/spotistat",
		},
		{
			key: "djambo",
			article: "a-draw-that-rerolled-itself",
			name: p.djambo.name.value,
			summary: p.djambo.summary.value,
			description: p.djambo.description.value,
			status: "live",
			technos: ["Next JS", "React", "next-intl", "DiceBear"],
			github: "https://github.com/SergeMezui16/player-random-picker",
			link: "https://player-random-picker.vercel.app",
		},
		{
			key: "hapwn",
			article: "a-spike-is-not-a-product",
			name: p.hapwn.name.value,
			summary: p.hapwn.summary.value,
			description: p.hapwn.description.value,
			status: "building",
			technos: ["Next JS", "Auth.js", "API Platform", "Zod"],
			github: "https://github.com/SergeMezui16/hapwn",
		},
		{
			key: "removebg",
			article: "the-model-runs-in-the-tab",
			name: p.removebg.name.value,
			summary: p.removebg.summary.value,
			description: p.removebg.description.value,
			status: "building",
			technos: ["Next JS", "@imgly/background-removal", "TypeScript"],
			github: "https://github.com/SergeMezui16/image-bg-remover",
		},
		{
			key: "transitup",
			article: "mobile-money-answers-in-xml",
			name: p.transitup.name.value,
			summary: p.transitup.summary.value,
			description: p.transitup.description.value,
			status: "left",
			technos: ["Symfony", "Twig", "PHP", "SQL"],
			github: "https://github.com/armeltech/transitUp_2023_Update",
			image: "/images/transit-up.png",
		},
		{
			key: "spacecoder",
			article: "a-folder-i-got-right-by-accident",
			name: p.spacecoder.name.value,
			summary: p.spacecoder.summary.value,
			description: p.spacecoder.description.value,
			status: "paused",
			technos: ["PHP", "JavaScript", "SQL"],
			github: "https://github.com/SergeMezui16/SpaceCoder",
			image: "/images/spacecoder.png",
		},
	];

	// The array is built fresh on every render, so sorting it in place is safe.
	data.sort((a, b) => ORDER[a.status] - ORDER[b.status]);

	return (
		<Section id="project" tone="primary">
			<SectionHeading question={t.question} title={t.title} tone="primary" />
			{/*
			 * Screenshots are in the dialog rather than on the card. Three of the
			 * eight projects have one, and two of those show a version that is no
			 * longer running, so a grid built around them would be mostly empty
			 * frames of old work.
			 */}
			<div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
				{data.map((project) => (
					<MotionDiv
						className="flex flex-col gap-3 rounded-lg bg-card p-5 text-card-foreground shadow-sm"
						key={project.key}
					>
						<div className="flex items-start justify-between gap-3">
							<h3 className="font-bold text-lg">{project.name}</h3>
							<span
								className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs", TONES[project.status])}
							>
								{t.status[project.status]}
							</span>
						</div>
						<p className="flex-1 text-muted-foreground text-sm leading-relaxed">
							{project.summary}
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
						<div className="mt-1 flex flex-wrap items-center gap-2">
							<ProjectDialog project={project} />
							{project.article && (
								<Button asChild size="icon" title={t.article.value} variant="ghost">
									<LocalizedLink params={{ slug: project.article }} to="/blog/$slug">
										<BookOpenIcon className="size-4.5 stroke-1" />
										<span className="sr-only">
											{t.article} {project.name}
										</span>
									</LocalizedLink>
								</Button>
							)}
							{project.github && (
								<Button asChild size="icon" title={t.source.value} variant="ghost">
									<a href={project.github} rel="noopener noreferrer" target="_blank">
										<GitHubIcon className="size-4.5" />
										<span className="sr-only">
											{t.source} {project.name}
										</span>
									</a>
								</Button>
							)}
							{project.link && (
								<Button asChild size="icon" title={t.visit.value} variant="ghost">
									<a href={project.link} rel="noopener noreferrer" target="_blank">
										<ExternalLinkIcon className="size-4.5 stroke-1" />
										<span className="sr-only">
											{t.visit} {project.name}
										</span>
									</a>
								</Button>
							)}
						</div>
					</MotionDiv>
				))}
			</div>
			<p className="mt-10 text-center text-primary-foreground/90 italic">{t.rest}</p>
		</Section>
	);
};

/** The long version of one project, behind a click. */
const ProjectDialog = ({ project }: { project: Project }) => {
	const t = useIntlayer("project");

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button className="-ml-2" size="sm" variant="ghost">
					{t.more}
				</Button>
			</DialogTrigger>
			<DialogContent className="max-h-[85dvh] overflow-y-auto tablet:max-w-2xl">
				<DialogHeader>
					<DialogTitle className="flex flex-wrap items-center gap-3">
						{project.name}
						<span
							className={cn("rounded-full px-2 py-0.5 font-normal text-xs", TONES[project.status])}
						>
							{t.status[project.status]}
						</span>
					</DialogTitle>
					<DialogDescription className="text-left leading-relaxed">
						{project.description}
					</DialogDescription>
				</DialogHeader>
				{project.image && (
					<img
						alt={project.name}
						className="w-full rounded-md border object-cover"
						loading="lazy"
						src={project.image}
					/>
				)}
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
				<div className="flex flex-wrap gap-2">
					{project.article && (
						<Button asChild size="sm" variant="outline">
							<LocalizedLink params={{ slug: project.article }} to="/blog/$slug">
								<BookOpenIcon className="size-4 stroke-1" /> {t.article}
							</LocalizedLink>
						</Button>
					)}
					{project.github && (
						<Button asChild size="sm" variant="outline">
							<a href={project.github} rel="noopener noreferrer" target="_blank">
								<GitHubIcon className="size-4" /> {t.source}
							</a>
						</Button>
					)}
					{project.link && (
						<Button asChild size="sm">
							<a href={project.link} rel="noopener noreferrer" target="_blank">
								{t.visit} <ExternalLinkIcon className="size-3.5 stroke-1" />
							</a>
						</Button>
					)}
				</div>
			</DialogContent>
		</Dialog>
	);
};
