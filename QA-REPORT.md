# Swiss Edition v0.11 - quality assurance release candidate

Baseline: Swiss Edition v0.10. No live deployment performed.

## Verified source-level checks
- 30 HTML files (29 JavaScript-rendered pages and one AMTRIP redirect).
- Node VM generated header, main and footer markup for 29 pages in both languages (58 combinations). This is a simulated DOM, not browser interaction testing; event handlers were not validated.
- No missing local href/src targets, missing checked fragment IDs, duplicate generated IDs, missing image alt attributes or missing H1 in those generated markup combinations. External URLs, CSS background URLs and actual network requests were not verified.
- All HTML files have title, description and viewport metadata.
- JavaScript syntax valid; scientific content.js unchanged from v0.10; original files retained.
- Primary vermilion/white and vermilion/chalk contrast exceeds 4.5:1; not a complete WCAG audit.

## Fixes
- Removed nonfunctional inquiry form and false success message; contact page explicitly states that online inquiries are not enabled. No contact address invented.
- Prevented native project filter submission and initialized shared filters.
- Added global hidden-state protection, keyboard focus outlines, reduced-motion rules, focusable main landmark and no-JavaScript notice.
- Fixed fragment-only links on nested page using base URL; cache-busted app.js.

## Release blockers / manual checks
- Chromium produced no rendered output within the test timeout; visual layout, real browser keyboard navigation, mobile menus, filters and language switching remain unverified.
- Confirm actual contacts or configure a secure form endpoint before production.
- Verify portraits, consent, affiliations, ORCID, fellow roster, project reporting relationships, funding and publication identifiers against authoritative sources.
- Test in Chrome/Edge/Safari on desktop and mobile, including the nested AMTRIP page, search/reset, dropdowns, citation download and anchor navigation.
- Verify external links, accessibility with assistive technology, actual performance and indexing after deployment to a staging URL. Do not claim WCAG compliance or production readiness from source checks alone.
