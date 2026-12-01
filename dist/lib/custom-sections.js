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
export function customSections(modules) {
    const out = {};
    for (const [file, mod] of Object.entries(modules)) {
        const name = /([a-z0-9][a-z0-9-]*)\.astro$/.exec(file)?.[1];
        if (name)
            out[name] = mod.default;
    }
    return out;
}
export const CUSTOM_SECTION_NAME = /^[a-z0-9][a-z0-9-]{0,40}$/;
/** <name> → the block type (custom_<name>, dashes as underscores, as CMS type names allow). */
export const customBlockType = (name) => `custom_${name.replace(/-/g, '_')}`;
/** Checks a section's .json; returns its problems (empty: fine). */
export function checkCustomSectionMeta(name, meta) {
    const problems = [];
    if (!CUSTOM_SECTION_NAME.test(name))
        problems.push(`"${name}": a name of lower case letters, digits and dashes.`);
    const m = meta;
    if (!m || typeof m !== 'object')
        return [...problems, `${name}.json isn't a JSON object.`];
    if (typeof m.label !== 'string' || !m.label.trim())
        problems.push(`${name}.json needs a "label".`);
    if (!Array.isArray(m.fields))
        problems.push(`${name}.json needs "fields" (a list of CMS fields).`);
    else
        for (const f of m.fields)
            if (!f || typeof f !== 'object' || typeof f.name !== 'string' || ['_type', 'hidden', 'blockId', 'resolveImage'].includes(f.name))
                problems.push(`${name}.json: every field needs a "name" (not _type, hidden, blockId or resolveImage).`);
    return problems;
}
