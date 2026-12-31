/** A markdown article, compiled to data by `vite/markdown.ts`. */
declare module "*.md" {
	const post: import("../vite/markdown").CompiledPost;
	export default post;
}
