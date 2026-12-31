# Domain-specific mail discovery

The site is a static Nginx runtime. Mail remains on the existing IMAP/SMTP provider independently of the web origin. These discovery responses advertise the established mail hostname, not the website hostname.

| Protocol | Discovery endpoint over HTTPS | Method |
| --- | --- | --- |
| Thunderbird AutoConfig 1.1 | `skymouse.co.bw/.well-known/autoconfig/mail/config-v1.1.xml` | GET, HEAD |
| Thunderbird alternate | `autoconfig.skymouse.co.bw/mail/config-v1.1.xml` | GET, HEAD |
| Outlook POX compatibility | `skymouse.co.bw/autodiscover/autodiscover.xml` (case-insensitive path) | POST |

The alternate hostnames are optional: the application supports them, but this change does not create DNS or certificate coverage for them. Clients can use the apex paths. The www aliases are also supported for direct diagnostics. IMAP 993 and authenticated SMTP 465 require implicit TLS; the mailbox username is the full email address. Thunderbird's XML uses `password-cleartext` **inside SSL/TLS** (normal password). POP3 is deliberately not advertised. The generic POX response contains no personalized LoginName, so some Outlook clients may require the full email address manually. Actual Outlook client compatibility is not certified by these HTTP tests.

The responses are static, no-store, never reflect user input, and do not proxy to Plesk or process mailbox credentials. Local access logging is disabled for these locations; review edge/proxy logging and redact query strings before publishing. No change to shared Plesk settings, DNS, mail routing, certificates, or Google Workspace is required to prepare this branch.

## Verification and cutover gate

CI exercises the exact runtime container, confirms XML, TLS configuration fields, methods, domain scope, no redirect on discovery, and website regression checks. Run `sh deploy/verify-runtime.sh CONTAINER http://127.0.0.1:PORT` on a private disposable container (Python 3 required on the test host).

**Do not deploy or cut over without approval.** Before any public DNS change, privately test the candidate with the real apex/www HTTPS certificate and hostname using origin-pinned requests (curl --resolve, no -k and no redirect following). A blanket apex-to-www redirect at the edge may prevent apex POST discovery or turn POST into GET. For this application only, after approval, keep HTTPS enforcement but replace the blanket canonical redirect with the Nginx canonical redirect in the regular website location, or use an equivalent scoped edge path exception. Do not modify the shared proxy configuration. Verify:

- An apex HTTPS GET to the well-known URL and a synthetic POX POST return 200 directly, not 301/302/404. Check both www equivalents.
- Ordinary apex website requests still redirect to https://www.skymouse.co.bw with path and query intact; www routes and custom 404 still work.
- IMAP and SMTP hostname, certificate validation and round-trip mail delivery remain healthy; Roundcube remains accessible.
- Use a disposable Thunderbird profile with an authorized test mailbox, not an existing profile. Confirm automatic detection and TLS, then controlled send/receive. POX is contract-tested only; test a disposable supported Outlook client if required.
- Existing clients must keep using mail.skymouse.co.bw. Public legacy discovery may still advertise the website hostname until the approved cutover. No changes to MX or mail-host records. Revert the candidate and its application-specific edge routing together if origin checks fail.

If mail moves to Google Workspace later, revisit/retire the discovery responses as a separate approved migration.

## References

- Mozilla AutoConfig: https://github.com/thunderbird/autoconfig/wiki
- Microsoft POX settings: https://learn.microsoft.com/en-us/exchange/client-developer/web-service-reference/action-pox
