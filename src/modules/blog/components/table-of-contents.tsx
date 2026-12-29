import { useIntlayer } from "react-intlayer";
import type { TocEntry } from "../model";

/**
 * The summary beside a post. It sticks under the header on wide screens and
 * is hidden below them, where a second column would push the prose into a
 * ribbon. `tableOfContents` already decided whether there is one at all.
 */
export const TableOfContents = ({ entries }: { entries: readonly TocEntry[] }) => {
	const content = useIntlayer("blog");

	if (entries.length === 0) return null;

	return (
		<nav
			aria-label={content.tableOfContents.value}
			className="hidden laptop:sticky laptop:top-28 laptop:block laptop:self-start"
		>
			<p className="mb-3 font-mono text-muted-foreground text-xs uppercase tracking-wider">
				{content.tableOfContents}
			</p>
			<ol className="space-y-2 border-l text-sm">
				{entries.map((entry) => (
					<li key={entry.id}>
						<a
							className="-ml-px block border-transparent border-l-2 pl-4 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
							href={`#${entry.id}`}
						>
							{entry.text}
						</a>
						{entry.children.length > 0 && (
							<ol className="mt-2 space-y-2">
								{entry.children.map((child) => (
									<li key={child.id}>
										<a
											className="-ml-px block border-transparent border-l-2 pl-8 text-muted-foreground text-xs transition-colors hover:border-primary hover:text-foreground"
											href={`#${child.id}`}
										>
											{child.text}
										</a>
									</li>
								))}
							</ol>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
};
