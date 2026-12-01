# Release notes

## 1.9.0

Custom sections: a site's own premium sections (any HTML, CSS and script) used in Designs like blocks, with their own
CMS fields (README, "Custom sections"). Each is src/sections/custom/<name>.astro and <name>.json; the CMS config adds it
as a Designs block type custom_<name> ("★ <label>"), DesignPage renders it with the site's component
(customSections prop, lib/custom-sections), and the AI connector's rules list its fields. Sites without
src/sections/custom don't change.

## 1.8.1

The SEO score works on sites whose pages are content files (Injectco): the SEO report links each page to its CMS
  file (by its preview_path) and reads its SEO → Focus keyword, so the editor's SEO panel and the SEO page score them.

## 1.8.0

Schema markup and canonical URLs typed in the CMS, page by page:

- SEO → Advanced → **Extra schema (JSON-LD)** on pages, Designs pages and blog posts: structured data pasted or typed
  in the CMS (e.g. a Service, Offer or Event; a pasted <script> tag is fine), output after the site's own schema
  (Organization, WebPage, breadcrumbs, FAQs). Checked at build: invalid JSON is left out with a warning, so the page
  still works; "@context" is added when missing; text can't close the script tag.
- Blog posts get **Canonical URL** under SEO → Advanced (pages and Designs pages already had it).
- The AI connector can change Site settings → SEO by page (seo-pages) on sites that have it (Injectco).

Nothing changes on a page until something is typed in.

## 1.7.0

Site settings → Brand for the AI connector and the AI builder: on sites that have a Brand settings file (brand: the
site's colours, fonts and button corners, from site-starter as of December 2026), an AI with "Site settings too" can
read and change it, like the header, footer and menu. So "make this site look like https://…" can set the whole look.
Sites without a Brand file don't change.

## 1.6.1

Photos uploaded in the CMS are made WebP, at most 2400 px, in the browser before they're saved: smaller files in the
repository and on the site. JPG and PNG only; GIFs (animations), WebP and SVG files stay as they are. Existing images
don't change. A site can change it in its cms/site.yml (media_libraries:).

## 1.6.0 (2026-11-28)

Designs: free-design pages, for any layout, with or without the site's header and footer (PPC landing pages). Nothing
changes on a site until it switches them on; Henderson's existing pages look the same.

- `designs: true` in cms/features.yml adds the Designs collection (cms/designs.yml): sections → columns → blocks
  (heading, text, image, gallery, buttons, card, list, features, numbers, quote, questions, video, map, form, divider,
  space, custom HTML/CSS), page header/footer switches, SEO like pages. The site adds the collection and route once
  (README, "Designs").
- `@investorade/site-cms-core/design`: `createDesignSchema`, `designPath`; `components/design/DesignPage.astro` renders
  a page in the site's fonts and colours (`--design-*` variables).
- Custom HTML/CSS are cleaned at build (`sanitizeDesignHtml`, `lib/design-css`: no scripts, frames, forms, handlers,
  @import or outside url()) and scoped to their own part.
- `admin/content-rules.json` lists Designs for the AI connector; the one-address check and the SEO report include them.
- Needs the CMS login from 2026-11-28 or later for the AI connector to create Designs pages.

## 1.5.0 (2026-11-26)

The AI connector for sites whose pages are content files (the first is Injectco). Henderson's pages and CMS don't change.

- Sites with `pages: false` can switch the AI connector on (`ai_connector: true` in cms/features.yml; before, it was
  always off for them). `admin/content-rules.json` then lists the site's page files (JSON under src/content/ in its own
  file collections) with their CMS fields and address (each file's `preview_path`), so an AI can change their text and
  images, but not add or delete pages. Blog posts work as on other sites.
- `admin/content-rules.json` also lists every page the build made (`addresses`), so menu links and redirects an AI
  writes are checked against real pages.
- Needs the CMS login from 2026-11-26 or later, which reads page files (an older one refuses those sites' rules).

## 1.4.3 (2026-11-26)

Posts under a blog path (e.g. /blog/) now preview at their real address. Henderson's CMS and pages don't change.

- Blog: for sites whose posts are under a blog path, the CMS config gives posts `preview_path: blog/{{slug}}/`, so the
  editor's live preview (and the CMS's "view on site") opens /blog/<post>/ instead of /<post>/.

## 1.4.2 (2026-11-25)

CMS fixes found on Injectco. Henderson's pages don't change; only one hint in its CMS does.

- Blog: the description for posts under a blog path read "/blog//" (the CMS hid "<its address>"). It now says "Each post is under /blog/".
- Site settings: the 404 page entry only shows for sites with the core's pages, or a site that has src/data/not-found.json.
- Site info: the search engine hint no longer names workers.dev ("The site's test address is always hidden").

## 1.4.1 (2026-11-25)

Extra post fields (`createPostSchema({ siteName, extend })`), listed in 1.4.0, now work: 1.4.0 shipped without them. A site's
fields come after the shared ones, so a site can also make a shared field stricter (e.g. require the featured image).

## 1.4.0 (2026-11-25)

For sites that aren't built like Henderson (the first is Injectco, a medical site on Cloudflare Pages). Nothing changes
for sites that don't use the new settings.

- `site_type: medical`: medical examples in the CMS hints.
- `features.pages: false`: no pages made of sections; the site lists its own page collections in `cms/collections.yml`
  (e.g. one data file per page). The AI connector needs pages made of sections, so it is off for such a site.
- `blog_path` (e.g. `/blog/`): posts at /blog/<post>/ instead of the site root.
- Extra post fields: `cms/post-fields.yml` (CMS fields, shown before SEO) and `createPostSchema({ siteName, extend })`.
- Sites on Cloudflare Pages (a domain whose DNS is outside Cloudflare): `@investorade/site-cms-core/pages`, the AI
  connector route as a Pages Functions middleware.

## 1.3.0 (2026-11-24)

The CMS core is no longer park-specific. A site says what it is and what it uses in `cms/features.yml`:

- `site_type`: `park` or `business`, for the examples in the CMS hints (alt text, focus keyword, post address), filled in
  with the site's own name and city. A site can replace any example (`wording`).
- `features`: `blog`, `popups` (#book-now in link hints) and `ai_connector`; a feature that is off leaves its CMS
  parts out.
- Pop-ups are optional: a site without `src/data/popups.json` builds. The blog sidebar card has no default text.
- The AI connector hints say "a CMS admin" instead of a brand name.

The update adds `cms/features.yml` to each site as a park with every feature on, so nothing else changes.

## 1.2.0 (2026-11-24)

Adds a short README to each site's `cms/` folder, saying what the three files are for and that the result
(`/admin/config.yml`) is made when the site builds. The update writes the file itself; nothing else changes on the site.

## 1.1.1 (2026-11-24)

Blog posts are read the same way whatever line endings their file has. Before, a post saved with Windows line endings
lost its FAQ data for Google in local builds (sites built on Cloudflare were not affected).

## 1.1.0 (2026-11-24)

The CMS config is now shared. A site's `/admin/config.yml` is put together when it builds (and by the dev server) from the
core's `cms/` parts and the site's own `cms/` folder, so changes to shared CMS fields reach every site with an update.

- Shared: the sign-in settings, page details, SEO, Social and Advanced fields, the Blog, and the Site info, AI connector,
  Redirects and 404 page settings, plus the shared image and button fields (`!core image`, `!core button`).
- The site keeps: `cms/site.yml` (repo, CMS title, logo, optional extra collections), `cms/sections.yml` (page section
  types) and `cms/settings.yml` (its own Site settings files).
- Moving a site to 1.1.0: split its `public/admin/config.yml` into those three files and delete it (the build stops while
  it is still there). Henderson's CMS config comes out identical, field for field.

## 1.0.0 (2026-11-24)

The first release, taken from Henderson RV Park as it was on 2026-11-24 (commit c93dc54). Nothing changes on a site that
moves to it: Henderson's built site is identical before and after.

- Build checks: redirects, sitemap, image descriptions and the SEO report; each form's lead emails and webhooks; one
  address per page and post.
- Content rules for the CMS's AI connector (admin/content-rules.json).
- Page and post schemas: only the title is required; empty SEO fields fall back to "<title> - <site name>" and the excerpt.
- SEO and schema.org tags (SEO.astro, SchemaOrg.astro), the blog engine, HTML cleaning, Markdown, links.
- The site Worker for the AI connector's addresses.
