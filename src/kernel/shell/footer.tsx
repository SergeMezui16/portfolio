import { useIntlayer } from "react-intlayer";
import pasker from "#/assets/img/pasker.png";
import { MotionDiv } from "#/components/motion";
import { Wordmark } from "./wordmark";

export const Footer = () => {
	const content = useIntlayer("app");

	return (
		<footer className="border-t bg-card pb-10">
			<MotionDiv className="container flex flex-col items-center justify-between gap-4 p-10 tablet:flex-row">
				<Wordmark />
				<div className="flex items-center gap-2 font-mono">
					<span>{content.footer.powered}</span>
					<img alt="Pasker" className="w-32" src={pasker} />
				</div>
			</MotionDiv>
		</footer>
	);
};
