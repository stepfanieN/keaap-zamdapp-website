# Swiss Edition v0.11.1 — Typography QA

- Baseline: v0.11. All 30 HTML files reference the shared typography stylesheet after existing CSS.
- Arial / Helvetica / sans-serif throughout; relative size tokens; root 100% of browser setting.
- H1 32–48 px, homepage hero 36–58 px, H2 24–32 px, subheadings 20 px, investigator names 18 px, body and text inputs 16 px, navigation/buttons/filter labels 15 px, profile metadata 14 px, captions 13 px; ORCID icon lettering is an intentional exception.
- Existing content and JavaScript unchanged.
- Chromium computed-style tests using inlined HTML, CSS and JavaScript (not actual local-file navigation): homepage, organization, team, publications, programs, about; at 1440 and 390 px. All returned Arial/Helvetica/sans-serif, 16 px body, 15 px navigation, expected H1 sizes, and no document horizontal overflow.
- Direct local-file navigation blocked by browser policy. Image assets and full deployment rendering, other pages, and bilingual interaction remain to be verified.
