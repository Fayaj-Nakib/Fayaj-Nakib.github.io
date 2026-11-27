# Release 1: security, accessibility and public-data privacy

The release combines the reviewed Batch 1 and Batch 1B improvements. Detailed historical audit evidence and the exact removal inventory are retained privately. This public summary intentionally omits sensitive historical locations, references and backup details.

## Scope

Patched dependencies; Node 22 project runtime; progressive enhancement and visible no-JavaScript content; canonical and social metadata on https://fayajnakib.com/; minimized public contact information; removal of the message-processing integration; certificate information retained without original downloads; private document and screenshot exclusion; export privacy guard. Existing visual design and static GitHub Pages architecture are retained.

All 39 original PDFs are withheld. Historical audit screenshots are withdrawn. The working public-safe CV draft and its sources remain private and are not approved for publication. Request CV opens Contact, offering LinkedIn messaging, which may require an account. No new messaging integration or personal contact channel is introduced.

## Verification

Run `npm ci`, `npm audit`, `npm run lint`, `npm run build` and `git diff --check`. The build automatically runs the export guard, validating public assets, metadata, fragment targets, static content visibility, absence of PDFs and absence of private contact structured data. Private storage is excluded from Git and the static export; ignore rules are not encryption or protection against deliberate force-add.

The existing browser runner tests 18 viewport/theme/script-loading cases and six accessibility scans. Install optional tools outside the project:

```powershell
npm.cmd install --prefix "$env:TEMP\portfolio-batch1-tools" --no-save --package-lock=false playwright-core@1.65.1 axe-core@4.14.1
$env:PORTFOLIO_SMOKE_OUTPUT='docs/portfolio-audit/release-1-browser-results.json'
node docs/portfolio-audit/batch-1-browser-smoke.cjs
```

For post-deployment checks, set `PORTFOLIO_SMOKE_ORIGIN` to the canonical HTTPS origin and `PORTFOLIO_SMOKE_EXTERNAL` to `allow`; choose an output filename separately.

The runner uses installed Chrome on Windows and blocks external requests. It does not send messages or independently validate third-party availability. No browser-testing packages are production dependencies. Release verification evidence is published only as sanitized results.

## Privacy and service boundaries

GitHub Pages hosts static content. Google Fonts and Cloudflare cdnjs receive network connection information when their assets load. Theme preference uses browser storage. External social, project and issuer links open independently operated services. Previous message-provider records and retention have not been inspected or erased. Applicable disclosure requirements and provider retention remain owner review items; no legal-compliance certification is claimed.

Current-tree and website removal do not erase historical Git objects, forks, clones, caches or downloaded copies. Historical remediation is a separate, private, targeted task requiring explicit authorization. No history rewrite, force-push, branch deletion, remote record deletion, visibility change or third-party contact is part of this release.

## Deployment and rollback

The authorized release is one reviewed commit pushed to main after all gates pass. The workflow performs clean installation, lint and build, including the privacy guard, and uploads only the generated static output. Verify both workflow jobs against the new commit, then check HTTPS and redirects, desktop/mobile themes, no-JavaScript visibility, metadata, certificate information, and removal responses using the private inventory. Website removal must be reported separately from historical exposure.

Rollback must be a forward corrective release based on the sanitized tree. Never redeploy a historical artifact that restores private information, original documents or vulnerable dependency versions. No DNS, domain, hosting or DNSSEC changes are included. Batch 2 remains out of scope. Maintenance includes the ESLint major-version support warning, provider disclosures and separately approved historical remediation.
