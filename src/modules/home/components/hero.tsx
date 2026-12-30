import { useIntlayer } from "react-intlayer";
import photoOriginal from "#/assets/img/photo-original.png";
import { MotionDiv } from "#/components/motion";
import { Button } from "#/components/ui/button";
import { LocalizedLink } from "#/kernel/i18n";

export const HeroSection = () => {
	const t = useIntlayer("home");

	return (
		<div className="container flex min-h-dvh items-center justify-center pt-24 pb-32" id="home">
			<div className="flex flex-col items-center gap-10 tablet:flex-row tablet:gap-16">
				<MotionDiv className="flex w-full items-center justify-center">
					<img
						alt="Serge Mezui"
						className="size-31 rounded-full object-cover shadow-lg shadow-primary/40 transition-transform duration-300 ease-out hover:scale-105 tablet:size-62 desktop:size-80"
						height={1080}
						src={photoOriginal}
						width={1080}
					/>
				</MotionDiv>
				<MotionDiv className="flex w-full flex-col gap-6 text-center tablet:gap-4 tablet:text-end">
					<h1 className="text-balance font-bold text-4xl tablet:text-6xl desktop:text-7xl">
						{t.name}
						<span className="text-primary">.</span>
					</h1>
					<p className="text-pretty text-lg tablet:text-xl">{t.bio}</p>
					<p className="text-muted-foreground">{t.nickName}</p>
					{/*
					 * `asChild` rather than a `<Button>` wrapped in a link: the
					 * wrapped version put a button inside an anchor, which is
					 * invalid, and left a clickable margin around the control.
					 */}
					<div className="flex justify-center gap-3 tablet:justify-end">
						<Button asChild size="lg">
							<LocalizedLink rel="noopener noreferrer" target="_blank" to="/cv">
								{t.cv}
							</LocalizedLink>
						</Button>
						<Button asChild size="lg" variant="outline">
							<LocalizedLink hash="service" to="/">
								{t.next}
							</LocalizedLink>
						</Button>
					</div>
				</MotionDiv>
			</div>
		</div>
	);
};
