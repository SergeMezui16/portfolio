import { useIntlayer } from "react-intlayer";
import { MotionDiv } from "#/components/motion";
import { Section, SectionHeading } from "./section";

const data = [
	{ name: "Alphoncine Water", image: "/images/alphoncine-logo.png" },
	{ name: "Transit'Up", image: "/images/transit-up-logo.png" },
	{ name: "It-Grafik", image: "/images/it-grafik-logo.png" },
] satisfies { name: string; image: string }[];

/**
 * Three logos, shown at once. They were in an autoplaying carousel, which
 * hid two thirds of the answer to "who have you worked with" behind a wait
 * and made the shortest section of the page the slowest one to read.
 */
export const EnterprisesSection = () => {
	const t = useIntlayer("enterprise");

	return (
		<Section id="enterprise">
			<SectionHeading question={t.question} title={t.title} />
			<MotionDiv>
				<ul className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
					{data.map((e) => (
						<li
							className="flex flex-col items-center gap-4 rounded-lg border bg-card p-6"
							key={e.name}
						>
							<img
								alt={e.name}
								className="h-24 w-auto max-w-full object-contain"
								loading="lazy"
								src={e.image}
							/>
							<p className="text-center font-bold text-muted-foreground">{e.name}</p>
						</li>
					))}
				</ul>
			</MotionDiv>
		</Section>
	);
};
