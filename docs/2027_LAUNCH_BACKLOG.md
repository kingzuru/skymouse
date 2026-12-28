# Skymouse 2027 website launch backlog

The corporate site should go live before the consultancy advertisement. Dates are proposed and depend on the readiness checks below.

| Target | Work |
| --- | --- |
| 15–18 December 2026 | Review the July rebuild, the live site's links and content, and the hosting plan. |
| 19–23 December 2026 | Review the new positioning, Products, Services, Our Work, Opportunities and Contact pages. Confirm leadership copy, case studies, product status and official URLs. |
| 24–31 December 2026 | Verify desktop and mobile on staging. Confirm the production host, HTTPS, static URL routing, error handling, canonical URLs and sitemap. Put the commercial CRM, corporate email and demo environments in place. |
| 4 January 2027 | Target corporate launch, after approval and end-to-end enquiry checks. |
| 5–26 January 2027 | Target consultancy advertisement on 5 January, applications closing on 19 January and shortlisting and interviews on 20–26 January. |
| 1 February–April 2027 | Target start on 1 February for the initial 90-day engagement. |

## Enquiry delivery

Verified on 28 December 2026. The local browser check confirmed that the assessment form preselects the correct topic and creates a draft addressed to `info@skymouse.co.bw`. Phemelo then confirmed receipt of a separate synthetic email at that address. This release uses the visitor's email app. Direct web submission and CRM routing still require their own implementation and delivery checks.

## Hosting rehearsal and cutover

Build the release branch in a separate Coolify application on MouseCloud. Use a build pipeline that runs `npm ci` and `npm run build`, and serve `out/` as a static site behind Nginx. Use a dedicated preview hostname with access controls. Leave the existing Hello monitor and production domain bindings in place during rehearsal.

- Verify HTTPS on the preview, directory indexes on deep links, query-string preservation on slash redirects, loading of `/_next/` assets, and the exported custom error page with an HTTP 404 status for unknown URLs.
- Check that `/blog`, `/blog/view?id=1` and `/site/terms-of-service` reach the exported archive, announcement and terms. Confirm the sitemap and robots files return 200. The legacy announcement and terms text comes from the current Skymouse site, and the release keeps links to both available.
- Before approving cutover, take a recoverable backup of the existing site and export the DNS zone. Record the previous web records and hosting configuration, then rehearse restoring the old site. Verify that the new origin can serve HTTPS for both the apex and `www`, and that apex-to-`www` redirects preserve the path and query.
- Keep the existing mail routing independent of the website move. On 28 December 2026 the apex A record was `109.203.125.122`, `www` was a CNAME to the apex, and the MX pointed to `mail.skymouse.co.bw` with its own A record at `109.203.125.122`. The web records had a six-hour TTL. Recheck these records before any change. If the EUKhost server is to be retired, verify mail on its replacement first.
- After approved cutover, confirm the live pages and sitemap return 200, a missing URL returns 404, and the legacy URLs still reach their content. Run an enquiry smoke test and submit the canonical sitemap in Search Console.

## Other checks before the website goes live

- Confirm the public portfolio copy and approve any named client references or screenshots. Keep the design-stage institutional work anonymous until the client clears attribution. Review the final website privacy notice against the selected host and enquiry workflow.
- Confirm what the Kwikslip domain should show at launch. Test the Konvox demo booking flow and its email delivery end to end.
- Choose the CRM and confirm who owns incoming business and product leads. Route approved enquiries into the sales pipeline with a source and category. Test delivery, routing and follow-up with test records before enabling the integration.
- Build the static export with `npm ci`, `npm run lint` and `npm run build`. Serve `out/` at the staging host root. Confirm directory indexes and `404.html` handling.

## Before recruitment is advertised

- Confirm who owns recruitment records and set up restricted access for applications outside the commercial pipeline.
- Confirm the opportunity wording, application instructions and applicant privacy notice.
- Publish only after the corporate website is operational and the application path has passed a test submission.

Insights and a standalone Business Partnerships page can follow in phase 2. Keep partnership contact available from Opportunities during phase 1.
