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
export declare function extraSchema(text: string | undefined | null): ExtraSchema;
