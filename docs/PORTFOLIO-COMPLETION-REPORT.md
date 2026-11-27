# Portfolio completion report

English-language professional portfolio focused on current software engineering opportunities in Bangladesh, international teams and remote work.

## Outcome and architecture

The existing portfolio now distinguishes demonstrated professional practice, project implementation, learning and future interests. It retains Next.js Pages Router, static export, Tailwind CSS, Framer Motion, GitHub Pages, the custom domain and existing privacy safeguards. No backend, database, CMS, analytics or production dependency was added. The contact form uses the existing EmailJS service. DNS and hosting settings were not changed.

Professional positioning is Software Engineer, spanning backend, full-stack development and systems integration. Experience descriptions remove unsupported operational metrics and detailed employer locations. Skills use conventional technical categories with concise project and training labels. The existing visual identity is preserved.

## Content completed

- DevBoard: workspace authorization, relational boundaries, signed webhook dispatch, job configuration and documented test coverage. Demo maturity and synchronous demo execution are explicit; unverified test counts are removed.
- I-SORT: undergraduate group thesis, team leadership, programming and assembly contributions, movement/drop prototype, time/budget constraints and incomplete validation. No validated swarm, accuracy or throughput claims.
- Basha Ledger: local pre-production rental accounting, decimal values, idempotent requests, transactions and correction records. Explicitly not approved for real financial records or deployment.
- FulfillFlow: limited to existing PHP foundation exercises, not a completed fulfillment platform.
- Academic profile: degree and CGPA, academic awards, competition participation distinguished from volunteering, and thesis context.
- Language records remain private; a public language card is omitted by owner preference.

Detailed Cassetex architecture remains omitted pending employer publication clearance. Transcript coursework is omitted because the transcript was unavailable. Two collaborator-owned projects are excluded from display pending verification of individual contributions. These are optional content updates, not release blockers.

## Four private CV drafts

General professional and software engineering CV drafts prioritize current employment opportunities. Specialized application materials remain private. All drafts are single-column PDFs with selectable text and are unpublished. Request CV leads to the contact section, with an EmailJS form and LinkedIn. Automated tests never send real messages.

## Performance

Three cold-cache local Chrome navigations before and after: 375 × 900 viewport, 150ms latency, 1.6Mbps download, 4× CPU throttling, uncompressed static server. Figures are medians, not Lighthouse scores or field Core Web Vitals. A contended diagnostic run was excluded; raw evidence is retained privately.

| Measurement | Before | After |
|---|---:|---:|
| Transferred bytes | 1,798,130 | 784,465 |
| Load event | 9,171ms | 4,970ms |
| Largest Contentful Paint | 2,444ms | 2,540ms |
| Cumulative Layout Shift | 0.04680 | 0.04672 |
| Requests | 27 | 22 |
| Third-party asset hosts | 4 | 0 |
| Total exported JS chunk bytes, uncompressed | 681,379 | 688,346 |

Transfer is approximately 56% lower and load time 46% lower. LCP is about 4% slower in this small sample; no LCP improvement is claimed. Layout shift is effectively unchanged. Added content slightly increases JS; no disproportionate refactoring was pursued. Responsive portraits are 14,914/37,246 bytes versus the 493,097-byte social JPEG. Fonts are self-hosted with their license; external icon stylesheets and unused assets/configuration were removed. All portrait variants were checked for absent EXIF/XMP/IPTC metadata.

## Security, privacy and maintainability

Clean installation, lint, production export and guard pass. Installed versions remain Next.js 16.4.6, React 19.2.0, ESLint 9.39.5 and eslint-config-next 16.4.6, using Node 22.23.3 and npm 12.2.1 locally. The current npm audit reports zero vulnerabilities across all severities. ESLint 9 is deprecated; ESLint 10 migration is deferred because current React/JSX accessibility plugins do not support it. No forced peer overrides were retained.

Actions are pinned to reviewed commit SHAs, use Node 24 action runtimes and Node 22 for the application, and separate build read permissions from deployment write permissions. Checkout does not persist credentials. CI audits dependencies and deploys only the guarded static export.

No PDFs, private CVs, original certificates, historical screenshots or private evidence are included in the export. Git ignores private storage; the export guard also rejects tracked private files and PDF signatures. Public source/documentation candidates were screened for known withheld contact values and credential patterns, alongside diff review. No scanner proves the absence of every possible secret.

Historical exposure remains an owner-only remediation task. A targeted isolated rehearsal removed identified assets and known contact literals, mapped author identities to noreply and preserved the current tree. Validation covered 670 reachable objects with zero remaining known literal matches, zero targeted paths and no unmapped author emails. Recovery evidence is ignored local storage, not encrypted storage. Active history was not rewritten. Current remote review found one branch, no releases, and a current sanitized Pages artifact; complete deployment/cache access remains an owner check. Older assessment evidence is retained privately.

Deleting current files does not remove historical commits, forks, clones or caches. Further cleanup requires separately authorized coordination and potentially GitHub assistance, following [GitHub's sensitive-data removal guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

The site discloses GitHub hosting, browser theme storage and external link processing. GitHub receives connection information under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). No analytics or third-party font request remains. Contact submissions use EmailJS and the connected email provider; this processing is described on the linked Privacy Policy page. No legal-compliance certification is claimed.

## Verification

| Gate | Result |
|---|---|
| Clean install, dependency audit, lint, production build | PASS |
| Export privacy guard, internal fragments and assets | PASS |
| Canonical, Open Graph, Twitter, Person and WebSite metadata | PASS |
| Sitemap, robots declaration, noindex 404 | PASS |
| Existing browser matrix | PASS: 18/18 |
| Axe WCAG-tagged scans | PASS: 6/6, zero detected violations |
| Light/dark, 320–1440px, keyboard, reduced motion | PASS within browser matrix |
| No JS, failed JS, delayed JS, visible essential content | PASS |
| 200% text resizing at 1280px | PASS; 320px cases separately cover narrow reflow |
| Browser exceptions and unexpected console errors | Zero in tested scenarios |
| Certificate verification links | PASS: 34/34 HTTP 200 |
| Other public project/GitHub/homepage links | PASS: HTTP 200 |
| LinkedIn automated destination check | BLOCKED: HTTP 999 anti-bot response; contact href verified |
| Full assistive-technology certification and field CWV | NOT TESTED; no certification claimed |

Reproducible browser instructions are in the README. Testing dependencies remain outside production. No real messages were submitted. Original audit baselines and detailed evidence are preserved privately; obsolete public reports were consolidated here.

## Release and maintenance

This report is the pre-publication verification checkpoint. The reviewed commit containing it is the release candidate; its exact SHA and deployment outcome are recorded in the final delivery response and private release evidence. The [GitHub Actions deployment history](https://github.com/Fayaj-Nakib/Fayaj-Nakib.github.io/actions/workflows/deploy.yml) associates each deployment with its commit. Production verification follows successful CI: live browser matrix, HTTPS/redirects, metadata and all previously withdrawn URLs across the apex, WWW and legacy host.

Rollback must be a corrective forward commit retaining document exclusions, contact minimization and patched dependencies. Do not restore an older unsafe export or historical sensitive assets.

## Owner actions

1. Review the private historical-remediation checklist, secure the recovery backup with encryption/restricted access, and separately authorize any coordinated history/cache/artifact cleanup. No automatic rewrite or remote deletion is authorized.
2. Review the private CV drafts and current employment details before sharing them.
3. Manually check LinkedIn while signed in and assess disclosure obligations for actual operating circumstances.
4. Optionally add a Search Console URL-prefix property for the canonical domain, complete an available owner verification method without DNS changes, submit `/sitemap.xml`, and inspect the homepage.
5. Maintain dependencies, action pins and links routinely; revisit ESLint compatibility. No new development batch is required.

## Professional positioning and contact correction

The current presentation prioritizes software engineering roles in Bangladesh while remaining open to international and remote opportunities. Detailed personal plans and language records are private. Case studies, thesis, achievements and static architecture are retained. The two general-purpose private CVs prioritize current employment; specialized drafts remain unchanged.

EmailJS uses the existing browser-public configuration and notification template only. The owner confirmed a fixed private recipient, disabled automatic replies and enabled abuse controls. The form includes required fields, length limits, native accessible validation, status announcements, timeout handling, a honeypot and client-side attempt throttling. Provider account settings and delivery are not independently tested; submission tests are mocked. No private recipient or credential is included in source.

Focused correction verification: lint, production build, dependency audit (zero reported vulnerabilities), export/privacy checks and public-content screening passed. The existing 18 browser scenarios and six accessibility scans passed. Mocked contact checks passed for required fields, email validation, honeypot, loading/success, fixed-template payload, no automatic replies, throttling, provider errors and network failure. No real messages were sent; real inbox delivery remains untested.
