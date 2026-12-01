/**
 * Fonts a design page can pick for itself (CMS → Designs → Page style → Heading font / Body font), so a page can take
 * another site's look (e.g. Injectco's thin Jost) without changing the whole site's Brand. Loaded from Google Fonts on
 * that page only. Names not in this list are ignored (the site's fonts stay).
 */
export const DESIGN_FONTS: Record<string, { stack: string; google: string }> = {
	Jost: { stack: "'Jost', system-ui, sans-serif", google: 'Jost:wght@200;300;400;500;600;700' },
	Montserrat: { stack: "'Montserrat', system-ui, sans-serif", google: 'Montserrat:wght@300;400;500;600;700;800' },
	Poppins: { stack: "'Poppins', system-ui, sans-serif", google: 'Poppins:wght@300;400;500;600;700' },
	Inter: { stack: "'Inter', system-ui, sans-serif", google: 'Inter:wght@300;400;500;600;700' },
	'DM Sans': { stack: "'DM Sans', system-ui, sans-serif", google: 'DM+Sans:wght@300;400;500;700' },
	Manrope: { stack: "'Manrope', system-ui, sans-serif", google: 'Manrope:wght@300;400;600;700;800' },
	Outfit: { stack: "'Outfit', system-ui, sans-serif", google: 'Outfit:wght@200;300;400;500;600;700' },
	'Work Sans': { stack: "'Work Sans', system-ui, sans-serif", google: 'Work+Sans:wght@300;400;500;600;700' },
	Raleway: { stack: "'Raleway', system-ui, sans-serif", google: 'Raleway:wght@300;400;600;700' },
	Lato: { stack: "'Lato', system-ui, sans-serif", google: 'Lato:wght@300;400;700;900' },
	'Open Sans': { stack: "'Open Sans', system-ui, sans-serif", google: 'Open+Sans:wght@300;400;600;700' },
	Oswald: { stack: "'Oswald', system-ui, sans-serif", google: 'Oswald:wght@300;400;500;600;700' },
	'Bebas Neue': { stack: "'Bebas Neue', Impact, sans-serif", google: 'Bebas+Neue' },
	'Playfair Display': { stack: "'Playfair Display', Georgia, serif", google: 'Playfair+Display:wght@400;500;600;700' },
	'Cormorant Garamond': { stack: "'Cormorant Garamond', Georgia, serif", google: 'Cormorant+Garamond:wght@300;400;500;600;700' },
	'DM Serif Display': { stack: "'DM Serif Display', Georgia, serif", google: 'DM+Serif+Display' },
	Lora: { stack: "'Lora', Georgia, serif", google: 'Lora:wght@400;500;600;700' },
	Merriweather: { stack: "'Merriweather', Georgia, serif", google: 'Merriweather:wght@300;400;700' },
};

/**
 * A design page's own fonts: the Google Fonts stylesheet to load (or null) and the CSS variables to set on the page
 * (the design blocks' --design-font-*, and the site's --heading-font / --body-font that custom sections use).
 */
export function designFonts(page: { heading_font?: string | null; body_font?: string | null } | undefined): { href: string | null; style: string } {
	const heading = page?.heading_font ? DESIGN_FONTS[page.heading_font] : undefined;
	const body = page?.body_font ? DESIGN_FONTS[page.body_font] : undefined;
	const families = [...new Set([heading?.google, body?.google].filter(Boolean))];
	const style = [
		heading && `--design-font-heading:${heading.stack};--heading-font:${heading.stack}`,
		body && `--design-font-body:${body.stack};--body-font:${body.stack};font-family:${body.stack}`,
	]
		.filter(Boolean)
		.join(';');
	return { href: families.length ? `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap` : null, style };
}
