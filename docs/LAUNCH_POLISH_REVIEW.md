# Launch Readiness Polish — Review

Issues: #4–#9. Review branch only; no production deployment, live configuration or DNS changes.

## Checks Run Locally

- `npm run lint`, `npm run build`, `npm run typecheck` passed; static export generated 33 pages.
- Chromium viewport checks across 23 selected site routes: 1920, 1440, 768, 390 and 320 CSS pixels. No horizontal overflow, failed local HTTP requests or page errors. All project and product visuals loaded; footer copyright/legal links present.
- Verified the new SHHA product is second, its case study resolves at the existing legacy URL, and its enquiry action preselects SHHA. Test entry composed the correct mailto draft without actually sending a message.
- Desktop and mobile screenshots inspected.
- Text contrast for #43524a: 8.25:1 (white), 7.67:1 (muted), 7.34:1 (soft green). No change to existing enquiry transport.
- New sitemap routes: /products/shha-revenue/ and /data-protection/. Existing /projects/municipal-revenue-and-billing-support/ and /site/terms-of-service/ retained.

## Review Before Public Launch

- Replace the three labelled workflow previews (SHHA, Kwikslip and Institutional Performance Platform) with approved, anonymised actual application screenshots when available. Institutional project details must be approved before public release. Existing RAMDDA, BR Properties and fictional Konvox demonstration screenshots retained.
- About imagery is illustrative and does not depict claimed Skymouse employees. SHHA uses a temporary typographic mark until approved product artwork is supplied.
- Privacy notice, data protection and website terms are draft public copy requiring company/legal approval; confirm retention, processing arrangements and contact responsibilities.
- Re-test in private MouseCloud preview after review/merge. Production and DNS remain on hold pending explicit launch approval.
