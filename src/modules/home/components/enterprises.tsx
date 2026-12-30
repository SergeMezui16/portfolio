import autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import { useIntlayer } from "react-intlayer";
import { Carousel, CarouselContent, CarouselItem } from "#/components/ui/carousel";
import { Section, SectionHeading } from "./section";

const data = [
	{ name: "It-Grafik", image: "/images/it-grafik-logo.png" },
	{ name: "Transit'Up", image: "/images/transit-up-logo.png" },
	{ name: "Alphocine Water", image: "/images/alphoncine-logo.png" },
] satisfies { name: string; image: string }[];

export const EnterprisesSection = () => {
	const plugin = useRef(autoplay({ delay: 2000, stopOnInteraction: false }));
	const t = useIntlayer("enterprise");

	return (
		<Section id="enterprise">
			<SectionHeading question={t.question} title={t.title} />
			<Carousel
				className="mx-auto w-fit"
				onMouseEnter={plugin.current.stop}
				onMouseLeave={plugin.current.reset}
				plugins={[plugin.current]}
			>
				<CarouselContent>
					{data.map((e) => (
						<CarouselItem className="flex flex-col items-center justify-center gap-4" key={e.name}>
							<img alt={e.name} className="w-50 rounded-lg" src={e.image} title={e.name} />
							<p className="font-bold text-muted-foreground italic">{e.name}</p>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
		</Section>
	);
};
