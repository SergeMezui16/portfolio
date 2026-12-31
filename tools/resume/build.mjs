/**
 * Renders the resume, one A4 PDF per language, into `public/resume/`.
 *
 * The PDFs used to come out of Google Slides, which meant a new phone number
 * was three manual exports and a Mandarin version was a layout nobody owned.
 * The content lives in `content.json` now and the layout lives here, so a
 * change is one edit and one command.
 *
 * Chrome prints the page. Fonts are whatever fontconfig has: Lato for the
 * Latin text and Noto Sans CJK SC for the Han, both already on this machine.
 *
 *   pnpm resume
 */

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const OUT = join(ROOT, "public/resume");

const NAME = "Serge Mezui";

/** Chrome, wherever this machine keeps it. */
const CHROME = [
	process.env.CHROME_PATH,
	"/usr/bin/google-chrome",
	"/usr/bin/chromium",
	"/usr/bin/chromium-browser",
].find((path) => path && existsSync(path));

const escape = (value) =>
	String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Bullets carry links from the content file, so they are not escaped. */
const list = (items) => items.map((item) => `<li>${item}</li>`).join("");

const job = (entry) => `
	<article class="entry">
		<h3>${escape(entry.role)}</h3>
		<p class="where">${escape(entry.where)}</p>
		<p class="when">${escape(entry.when)}</p>
		${entry.bullets.length ? `<ul>${list(entry.bullets)}</ul>` : ""}
	</article>`;

const study = (entry) => `
	<article class="entry">
		<h3>${escape(entry.degree)}</h3>
		<p class="where">${escape(entry.school)}</p>
		<p class="when"><span>${escape(entry.where)}</span><span>${escape(entry.when)}</span></p>
	</article>`;

const detail = (item) =>
	item.href
		? `<li><a href="${item.href}">${escape(item.text)}</a></li>`
		: `<li>${escape(item.text)}</li>`;

function page(cv, photo) {
	const s = cv.sections;
	return `<!DOCTYPE html>
<html lang="${cv.lang}">
<head>
<meta charset="utf-8">
<title>${NAME} ${cv.lang.toUpperCase()}</title>
<style>
	@page { size: A4; margin: 0; }

	:root {
		--ink: #1a2a36;
		--band: #e9e9e9;
		--muted: #4a5560;
		--on-dark: #ffffff;
		--on-dark-muted: #cfd6dc;
		--aside: 31.3%;
	}

	* { box-sizing: border-box; margin: 0; padding: 0; }

	html {
		font-family: Lato, "Noto Sans CJK SC", "Noto Sans", sans-serif;
		font-size: 10pt;
		line-height: 1.45;
		color: var(--ink);
		-webkit-print-color-adjust: exact;
		print-color-adjust: exact;
	}

	/* The two columns are one grid so the dark rail reaches the page edge. */
	body {
		width: 210mm;
		min-height: 297mm;
		display: grid;
		grid-template-columns: 1fr var(--aside);
	}

	main { grid-column: 1; }
	aside {
		grid-column: 2;
		grid-row: 1 / -1;
		background: var(--ink);
		color: var(--on-dark);
		padding: 13mm 7mm 10mm 7mm;
	}

	header {
		background: var(--band);
		display: flex;
		align-items: center;
		gap: 7mm;
		padding: 9mm 8mm;
	}

	header img {
		width: 27mm;
		height: 27mm;
		border-radius: 50%;
		object-fit: cover;
	}

	header h1 {
		font-size: 25pt;
		font-weight: 900;
		letter-spacing: -0.01em;
		line-height: 1.1;
	}

	header p {
		font-size: 11.5pt;
		color: var(--muted);
		margin-top: 1mm;
	}

	main section { padding: 0 8mm; margin-top: 7mm; }

	h2 {
		font-size: 15pt;
		font-weight: 900;
		letter-spacing: 0.01em;
		margin-bottom: 3mm;
	}

	aside h2 {
		font-size: 13.5pt;
		color: var(--on-dark);
		margin-bottom: 3mm;
	}

	aside section + section { margin-top: 7mm; }

	.entry + .entry { margin-top: 4mm; }
	.entry h3 { font-size: 10pt; font-weight: 700; }
	.entry .where { color: var(--muted); }
	.entry .when {
		font-style: italic;
		color: var(--muted);
		display: flex;
		justify-content: space-between;
		gap: 4mm;
	}

	.entry ul { margin: 1.5mm 0 0 5mm; }
	.entry li { padding-left: 1mm; }

	aside ul { list-style: none; }
	aside li + li { margin-top: 2mm; }
	aside .lines li + li { margin-top: 0.5mm; }
	aside .bullets li { padding-left: 3.5mm; text-indent: -3.5mm; }
	aside .bullets li::before { content: "• "; }
	aside a { color: var(--on-dark); }

	a { color: inherit; text-decoration: underline; }
	/* Chinese has no spaces to break on, so long runs wrap mid-token. */
	html[lang="zh"] { line-break: strict; word-break: normal; }
	html[lang="zh"] h1 { letter-spacing: 0; }
	/* Noto Sans CJK has no italic, so a slant here is one the renderer
	 * invented. Han is set upright. */
	html[lang="zh"] .when { font-style: normal; }
</style>
</head>
<body>
	<main>
		<header>
			<img alt="" src="data:image/jpeg;base64,${photo}">
			<div>
				<h1>${NAME}</h1>
				<p>${escape(cv.title)}</p>
			</div>
		</header>

		<section>
			<h2>${escape(s.profile)}</h2>
			<p>${escape(cv.profile)}</p>
		</section>

		<section>
			<h2>${escape(s.experience)}</h2>
			${cv.experience.map(job).join("")}
		</section>

		<section>
			<h2>${escape(s.education)}</h2>
			${cv.education.map(study).join("")}
		</section>
	</main>

	<aside>
		<section>
			<h2>${escape(s.details)}</h2>
			<ul>${cv.details.map(detail).join("")}</ul>
		</section>

		<section>
			<h2>${escape(s.skills)}</h2>
			<ul class="bullets">${list(cv.skills.map(escape))}</ul>
		</section>

		<section>
			<h2>${escape(s.languages)}</h2>
			<ul class="lines">${list(cv.languages.map(escape))}</ul>
		</section>

		<section>
			<h2>${escape(s.focus)}</h2>
			<ul class="lines">${list(cv.focus.map(escape))}</ul>
		</section>
	</aside>
</body>
</html>`;
}

if (!CHROME) {
	console.error("No Chrome found. Set CHROME_PATH to its binary.");
	process.exit(1);
}

const content = JSON.parse(readFileSync(join(HERE, "content.json"), "utf8"));
const photo = readFileSync(join(HERE, "photo.jpg")).toString("base64");
const work = mkdtempSync(join(tmpdir(), "resume-"));

mkdirSync(OUT, { recursive: true });

try {
	for (const [locale, cv] of Object.entries(content)) {
		if (locale.startsWith("_")) continue;

		const html = join(work, `${locale}.html`);
		const pdf = join(OUT, cv.file);
		writeFileSync(html, page(cv, photo));

		execFileSync(
			CHROME,
			[
				"--headless",
				"--disable-gpu",
				"--no-sandbox",
				"--no-pdf-header-footer",
				`--print-to-pdf=${pdf}`,
				`file://${html}`,
			],
			{ stdio: ["ignore", "ignore", "pipe"] },
		);

		console.log(`  ${locale}  ->  public/resume/${cv.file}`);
	}
} finally {
	rmSync(work, { recursive: true, force: true });
}
