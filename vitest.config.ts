import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

/**
 * Tests get their own Vite configuration rather than the application's. The
 * app config starts the TanStack Start, Nitro and intlayer plugins, none of
 * which a unit test needs — and the intlayer plugin keeps a watcher alive,
 * which held the runner open for ten seconds after the last assertion.
 */
export default defineConfig({
	plugins: [tsconfigPaths({ projects: ["./tsconfig.json"] })],
	test: {
		environment: "node",
		include: ["src/**/*.test.{ts,tsx}", "vite/**/*.test.ts"],
	},
});
