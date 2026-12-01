/**
 * A page's "Extra schema (JSON-LD)" (SEO → Advanced): structured data typed or pasted in the CMS, output after the
 * site's own schema.org graph. It's checked here: only a JSON object (or a list of them) gets on the page, with
 * "@context": "https://schema.org" added when missing; anything else (a typo, a <script> tag pasted around it) is left
 * out with a build warning, so it can't break the page. Text is escaped so it can't close the script tag.
 */

export interface ExtraSchema {
	/** What goes in <script type="application/ld+json">, one per object. */
	scripts: string[];
	/** Why it was left out, or null. */
	error: string | null;
}

export function extraSchema(text: string | undefined | null): ExtraSchema {
	let raw = (text ?? '').trim();
	if (!raw) return { scripts: [], error: null };
	// Pasted with its tag: <script type="application/ld+json"> … </script>.
	const tagged = /^<script\b[^>]*>([\s\S]*)<\/script>\s*$/i.exec(raw);
	if (tagged) raw = tagged[1].trim();
	let value: unknown;
	try {
		value = JSON.parse(raw);
	} catch (ex) {
		return { scripts: [], error: `isn't valid JSON (${(ex as Error).message})` };
	}
	const items = Array.isArray(value) ? value : [value];
	if (!items.length || !items.every((v) => v && typeof v === 'object' && !Array.isArray(v))) return { scripts: [], error: 'must be a JSON object (or a list of objects) like { "@type": "Service", … }' };
	return {
		scripts: items.map((item) => JSON.stringify({ '@context': 'https://schema.org', ...(item as object) }).replace(/</g, '\\u003c')),
		error: null,
	};
}
