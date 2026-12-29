import {
	ContactSection,
	EnterprisesSection,
	HeroSection,
	ProjectsSection,
	ServicesSection,
	SkillsSection,
} from "../components";

/**
 * The portfolio itself: one page, six sections, read top to bottom. The order
 * is the argument — who I am, what I do, what I know, what I built, who I
 * built it with, and how to reach me.
 */
export const HomeScreen = () => (
	<>
		<HeroSection />
		<ServicesSection />
		<SkillsSection />
		<ProjectsSection />
		<EnterprisesSection />
		<ContactSection />
	</>
);
