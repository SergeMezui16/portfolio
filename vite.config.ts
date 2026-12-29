import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import { intlayer } from "vite-intlayer";
import viteTsConfigPaths from "vite-tsconfig-paths";
import intlayerConfig from "./intlayer.config";
import { markdown } from "./vite/markdown";

export default defineConfig({
	plugins: [
		devtools(),
		nitro(),
		viteTsConfigPaths({ projects: ["./tsconfig.json"] }),
		tailwindcss(),
		// Compiles content/blog/*.md into data modules. Must run before anything
		// that would try to parse markdown as JavaScript.
		markdown({
			defaultLocale: intlayerConfig.internationalization?.defaultLocale ?? "en",
		}),
		tanstackStart(),
		viteReact(),
		intlayer(),
	],
	resolve: {
		// React 19 is hoisted differently by pnpm for a few transitive
		// dependencies; without this the app mounts twice and hooks blow up.
		dedupe: ["react", "react-dom", "react/jsx-runtime"],
	},
	ssr: {
		// CommonJS-only packages the SSR pass has to bundle rather than import.
		noExternal: [
			"embla-carousel-react",
			"embla-carousel-autoplay",
			"embla-carousel",
			"usehooks-ts",
		],
	},
});
