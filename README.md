# Software engineering portfolio

English-language portfolio for Md. Fayaj Nakib, with backend and full-stack engineering experience, evidence-based project case studies and a focus on current opportunities in Bangladesh, international teams and remote work.

Live: https://fayajnakib.com

## Development

Use Node 22 (see `.nvmrc`) and the committed lockfile:

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Next.js Pages Router exports a static site to `out/`. Tailwind CSS and Framer Motion retain the existing visual design. Essential content and native case-study disclosures work without JavaScript. No backend, analytics or production testing dependencies are required. Request CV leads to the contact section, with an EmailJS form and LinkedIn contact.

`npm run build` automatically runs the export guard: private-file exclusion, PDF signatures, internal fragments/assets, canonical metadata, sitemap and robots checks. The dedicated `/privacy` page describes hosting, contact processing and browser storage. GitHub Actions runs installation, dependency audit, lint and guarded build before deploying only `out/`.

## Content and assets

Content lives in `data/`; components describe presentation. Clearly distinguish professional experience, project implementation and learning interests. Publish only verified claims. Never force-add ignored application documents, CVs, personal records or historical evidence.

The portrait uses 208px and 416px WebP variants; the metadata-stripped JPEG remains the social image. Inspect replacements and remove EXIF/XMP/IPTC before publishing. Geist is self-hosted under the SIL Open Font License in `public/fonts/OFL.txt`; other icons are inline SVG.

## Optional browser verification

Reuse `docs/portfolio-audit/batch-1-browser-smoke.cjs`. On Windows with Google Chrome in its default installation directory:

```powershell
npm.cmd install --prefix "$env:TEMP/portfolio-batch1-tools" --no-save playwright-core@1.65.1 axe-core@4.14.1
New-Item -ItemType Directory -Force .private/completion | Out-Null
$env:PORTFOLIO_SMOKE_OUTPUT = '.private/completion/browser-results.json'
node docs/portfolio-audit/batch-1-browser-smoke.cjs
```

Run after building. The runner tests 18 viewport/theme/script scenarios, six homepage axe scans, 200% text resizing, mocked contact scenarios and four focused skills/footer/privacy checks (including three privacy-page axe scans). Set `PORTFOLIO_SMOKE_CONTACT_ONLY=1` to rerun only contact checks against an unchanged build. To test production, set `PORTFOLIO_SMOKE_ORIGIN=https://fayajnakib.com` and `PORTFOLIO_SMOKE_EXTERNAL=allow`. Contact submissions are intercepted and mocked; no real messages are sent. Results belong in ignored storage. Automated checks supplement manual review; they are not a WCAG certification.

See [the completion report](docs/PORTFOLIO-COMPLETION-REPORT.md) for results, limitations and routine maintenance.

## Contact configuration

The form calls EmailJS only on submission. `data/contact.json` contains browser-public service/template identifiers and a public key, never a private key or recipient address. The notification template must use a fixed recipient, have automatic replies disabled and retain provider-side abuse controls. These settings were confirmed by the owner; they are not independently inspected by the build. Client validation, a honeypot and a 30-second attempt limit supplement provider controls. Do not add an automatic-reply template or dynamic recipient parameter.

The UI describes EmailJS and connected-mail-provider processing. Test submissions must be intercepted and mocked; never send real messages during automated tests. Detailed language records and application plans remain private.
