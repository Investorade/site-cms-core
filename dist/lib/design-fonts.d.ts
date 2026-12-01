/**
 * Fonts a design page can pick for itself (CMS → Designs → Page style → Heading font / Body font), so a page can take
 * another site's look (e.g. Injectco's thin Jost) without changing the whole site's Brand. Loaded from Google Fonts on
 * that page only. Names not in this list are ignored (the site's fonts stay).
 */
export declare const DESIGN_FONTS: Record<string, {
    stack: string;
    google: string;
}>;
/**
 * A design page's own fonts: the Google Fonts stylesheet to load (or null) and the CSS variables to set on the page
 * (the design blocks' --design-font-*, and the site's --heading-font / --body-font that custom sections use).
 */
export declare function designFonts(page: {
    heading_font?: string | null;
    body_font?: string | null;
} | undefined): {
    href: string | null;
    style: string;
};
