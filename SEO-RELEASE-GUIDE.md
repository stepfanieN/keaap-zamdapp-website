# v0.12 — Academic SEO / internal review build

This package intentionally requests `noindex, follow` on every HTML page, including the existing public site pages. This is a conservative review-stage choice, not an access-control mechanism. If deployed to the current public URL, it may cause previously indexed pages to disappear from search results. If retaining current search visibility is essential, keep this package on a separate review environment until approval. Do not publish confidential or unapproved personal material even when noindex is present.

## Implemented
- 27 individual researcher pages (one per central investigator or approved fellow; the overlapping Stepfanie investigator/fellow record has one URL). The database's existing approval flags are not independent evidence of consent.
- Directory links, English prerendered HTML for 56 dynamic pages, client-side English/Kiswahili behavior retained, one redirect retained. The static snapshots are generated from the same JavaScript renderers, not separately edited copies.
- Page titles/descriptions, absolute canonical URLs, Open Graph and Twitter card metadata; Schema.org WebSite, Organization, WebPage, ProfilePage, Person and ScholarlyArticle metadata. Existing ORCID IDs are checksum-checked, not independently verified.
- Draft launch sitemap: `sitemap-launch.xml` contains 28 distinct core canonical URLs. Profile URLs are excluded until approved. Do not submit this file in the review phase.
- A project-directory robots.txt is supplied for portability. On GitHub Pages project sites, crawlers normally request robots.txt at the host root, not the project path. The page-level noindex is the safeguard here. Do not block crawling of pages where noindex must be read.

## Maintenance
After editing assets/js/content.js or the application renderers, run `node tools/build-seo.cjs` from the repository root before publishing. It regenerates the English snapshots, profile pages, metadata and review directives. If a researcher is removed from the database, remove their obsolete profile HTML file before rebuilding. The current build script targets review mode and will restore noindex on regeneration; adjust it deliberately for launch. Source data and hero image are unchanged from v0.11.16.

## Launch checklist
1. Confirm names, affiliations, appointments, programme membership, publication metadata, ORCID identity and permission to publish portraits/biographies. Remove or withhold unapproved information from the publicly accessible site.
2. Complete desktop/mobile browser tests, language switching, filters, profile links and accessibility. Confirm the live URLs return HTTP 200, canonical URLs are correct, and social images are accessible.
3. Configure Google Search Console using a URL-prefix property for the deployed project URL and verify ownership. Configure Bing Webmaster Tools if desired. These account actions are not performed by this package.
4. Update the generator to omit noindex only on approved canonical pages; leave unapproved pages noindex. Ensure aliases canonicalize correctly. Rebuild; check both raw and rendered HTML.
5. Generate sitemap.xml containing only approved, indexable canonical URLs, including approved researcher pages. Submit its deployed URL to Search Console, then inspect important URLs. Sitemap submission and structured data do not guarantee indexing or rankings.
6. Monitor indexing and fix reported issues. No external tracking scripts were added.

## Validation
Node syntax and generator execution (including rerun), 57 HTML files with one canonical, one description and one robots tag each, nonempty main content, JSON-LD parsing, XML parsing, local file references, unique HTML IDs, all profile destinations, source database and hero image byte equality checked. No live deployment, browser rendering, search engine indexing, external citation checks or search-engine-specific structured-data eligibility tests performed.
