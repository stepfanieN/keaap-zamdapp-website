# v0.12.1 — Contact form

Static HTML POST fallback plus native vanilla JavaScript fetch, without a CDN dependency. Form endpoint: https://formspree.io/f/mdezowbk. English and Kiswahili form content. No recipient email or credentials embedded. Required name, email, topic, message and consent; optional organisation and country. No attachments. A honeypot is included; configure provider-side spam controls and limits in Formspree.

## Deployment and verification
1. Obtain approval for third-party processing and review the Formspree privacy policy, retention and access settings. Confirm recipient email and notifications in Formspree. The consent checkbox is not a substitute for institutional privacy review.
2. Upload the extracted package to the existing GitHub Pages repository. Review-stage noindex remains in place; this is not access control and may remove indexed pages from search results.
3. Open contact.html, submit a clearly marked test enquiry with non-sensitive information, and check the Formspree dashboard and recipient inbox (including spam). Reply to verify reply routing. Test invalid email, unchecked consent, mobile layout, both languages and blocked network. Without JS, the form posts directly to Formspree and uses its hosted response page.
4. A success message indicates acceptance by Formspree, not proof of email delivery. On ambiguous failures check dashboard before retrying to avoid duplicates.

## Maintenance
Run `node tools/test-contact.cjs` for mocked submission checks. After adding fellows, run `node tools/build-seo.cjs` from the repository root and recheck profiles, metadata, canonical URLs and sitemap. The builder preserves review-stage noindex; activate indexing only after approval. Contact changes do not require adding any secrets to GitHub.

## Scope
No live submission, email delivery, mobile browser or privacy compliance verification performed. Kiswahili copy needs native-speaker review. Language switching rerenders the page and clears unsent entries; finish composing before switching languages.
