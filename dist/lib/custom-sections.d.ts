/**
 * Custom sections: a site's own premium sections (any HTML, CSS and script), used in Designs like blocks and edited in
 * the CMS through their own fields. Each is two files in the site:
 *
 *   src/sections/custom/<name>.astro   the section: gets its fields as props (plus blockId and resolveImage)
 *   src/sections/custom/<name>.json    { "label": "Video hero", "description": "…", "fields": [CMS fields], "example": {…} }
 *
 * The CMS config adds each as a Designs block type custom_<name> (cms-config.ts), and the design route passes the
 * components to DesignPage with customSections(import.meta.glob('../sections/custom/*.astro', { eager: true })).
 */
/** File-name map from an eager import.meta.glob of src/sections/custom/*.astro. */
export declare function customSections(modules: Record<string, {
    default: unknown;
}>): Record<string, unknown>;
export declare const CUSTOM_SECTION_NAME: RegExp;
/** <name> → the block type (custom_<name>, dashes as underscores, as CMS type names allow). */
export declare const customBlockType: (name: string) => string;
export interface CustomSectionMeta {
    label: string;
    description?: string;
    fields: Record<string, unknown>[];
    example?: Record<string, unknown>;
}
/** Checks a section's .json; returns its problems (empty: fine). */
export declare function checkCustomSectionMeta(name: string, meta: unknown): string[];
