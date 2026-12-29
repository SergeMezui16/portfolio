import { createRouter } from "@tanstack/react-router";
import { NotFoundPage } from "#/kernel/shell";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultNotFoundComponent: NotFoundPage,
	});
}
