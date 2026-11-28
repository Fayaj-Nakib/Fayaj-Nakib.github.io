import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'

// Fail the build if withheld originals accidentally re-enter public distribution.
assert.equal(execFileSync('git', ['ls-files', '--', '.private'], { encoding: 'utf8' }).trim(), '', 'Private backups must not be tracked')
assert(!fs.existsSync('out/.private') && !fs.existsSync('public/.private'), 'Private backup directory entered public distribution')

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? files(path.join(dir, entry.name)) : [path.join(dir, entry.name)])
}
for (const dir of ['public', 'out']) {
  for (const file of files(dir)) {
    const bytes = fs.readFileSync(file)
    assert(!/\.pdf$/i.test(file) && !bytes.subarray(0, 1024).includes(Buffer.from('%PDF-')), 'Unapproved PDF in public distribution')
  }
}
const html = fs.readFileSync('out/index.html', 'utf8')
assert(!/opacity:\s*0(?:[;"}])/.test(html), 'Static homepage contains initially invisible content')
assert(html.includes('href="https://fayajnakib.com/"'), 'Missing canonical domain')
assert(!html.includes('https://fayaj-nakib.github.io/'), 'Old website domain in homepage')
for (const [name, expected] of [
  ['og:url', 'https://fayajnakib.com/'],
  ['og:image', 'https://fayajnakib.com/profile.jpg'],
  ['twitter:image', 'https://fayajnakib.com/profile.jpg'],
]) {
  const tag = [...html.matchAll(/<meta\b[^>]*>/g)].map(match => match[0]).find(value => value.includes(`="${name}"`))
  assert(tag?.includes(`content="${expected}"`), `Incorrect metadata: ${name}`)
}
const jsonLd = html.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/)
assert(jsonLd, 'Missing Person structured data')
const person = JSON.parse(jsonLd[1])
assert.equal(person.url, 'https://fayajnakib.com/')
assert.equal(person.image, 'https://fayajnakib.com/profile.jpg')
assert(!html.includes('tel:') && !html.includes('"telephone"'), 'Personal phone reintroduced')
assert(!/mailto:/.test(html), 'Private contact address reintroduced')
assert(!person.email && !person.address, 'Personal contact structured data reintroduced')
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))
for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
  assert(ids.has(target), `Missing fragment target: ${target}`)
}
for (const [, asset] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
  const target = path.join('out', decodeURIComponent(asset).replaceAll('&amp;', '&'))
  assert(fs.existsSync(target) || fs.existsSync(target + '.html'), 'Missing local homepage asset')
}
const certificates = JSON.parse(fs.readFileSync('data/certifications.json', 'utf8'))
function check(value) {
  if (typeof value === 'string' && value.startsWith('/') && value.endsWith('.pdf')) {
    assert(fs.existsSync(path.join('out', value)), 'Missing certificate document')
  } else if (value && typeof value === 'object') Object.values(value).forEach(check)
}
check(certificates)
// Populate only after explicit owner approval of the exact redacted image bytes.
const approvedPreviews = JSON.parse(fs.readFileSync('data/approvedCertificatePreviews.json', 'utf8'))
const previewPaths = new Set()
for (const [title, previews] of Object.entries(approvedPreviews)) {
  assert(certificates.awards.some(award => award.title === title), 'Unknown preview achievement')
  for (const preview of previews) {
    assert(/^\/certificates\/[a-z0-9-]+\.webp$/.test(preview.src), 'Invalid certificate preview path')
    assert(preview.alt && preview.label && preview.width > 0 && preview.height > 0, 'Missing accessible preview information')
    previewPaths.add(preview.src)
    for (const dir of ['public', 'out']) {
      const bytes = fs.readFileSync(path.join(dir, preview.src))
      assert.equal(createHash('sha256').update(bytes).digest('hex'), preview.sha256, 'Certificate preview differs from approved bytes')
      assert(bytes.toString('ascii', 8, 12) === 'WEBP', 'Preview must be flattened WebP')
    }
  }
}
for (const dir of ['public', 'out']) {
  const previewDir = path.join(dir, 'certificates')
  if (fs.existsSync(previewDir)) for (const file of files(previewDir)) {
    assert(previewPaths.has('/' + path.relative(dir, file).replaceAll('\\', '/')), 'Unapproved certificate preview in export')
  }
}
assert(!html.includes('fonts.googleapis.com') && !html.includes('cdnjs.cloudflare.com') && !html.includes('cdn.jsdelivr.net'), 'Third-party asset dependency reintroduced')
const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/g)].map(match => JSON.parse(match[1]))
assert(schemas.some(value => value['@type'] === 'WebSite' && value.url === 'https://fayajnakib.com/'), 'Missing canonical WebSite schema')
assert(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html), 'Homepage must remain indexable')
const notFound = fs.readFileSync('out/404.html', 'utf8')
assert(/<meta[^>]*name="robots"[^>]*content="noindex, follow"/.test(notFound), '404 must be noindex')
assert(!notFound.includes('rel="canonical"'), '404 must not canonicalize to the homepage')
assert(fs.readFileSync('out/robots.txt', 'utf8').includes('Sitemap: https://fayajnakib.com/sitemap.xml'), 'Missing sitemap declaration')
const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8')
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), ['https://fayajnakib.com/', 'https://fayajnakib.com/privacy'], 'Unexpected sitemap URLs')
assert(html.includes('/profile-208.webp') && html.includes('/profile-416.webp'), 'Missing responsive portrait sources')

const prohibitedPublicContent = /\bGerman(?:y)?\b|Werkstudent|Winter Semester|2027\/28|relocation|Master['’]?s applications|work (?:authorization|eligibility)|admission eligibility|German language/i
for (const text of [...files('out').filter(file => /\.(html|json|js|txt|xml)$/.test(file)).map(file => fs.readFileSync(file, 'utf8')), fs.readFileSync('README.md', 'utf8'), fs.readFileSync('docs/PORTFOLIO-COMPLETION-REPORT.md', 'utf8')]) {
  assert(!prohibitedPublicContent.test(text), 'Private application plans entered public content')
}
assert(!html.includes('IELTS Academic') && !html.includes('Language qualifications'), 'Detailed language record reintroduced')
const contact = JSON.parse(fs.readFileSync('data/contact.json', 'utf8'))
assert.deepEqual(Object.keys(contact).sort(), ['publicKey', 'serviceId', 'templateId'])
assert(Object.values(contact).every(value => typeof value === 'string' && /^[-\w]+$/.test(value)), 'Invalid browser-public contact configuration')

const privacy = fs.readFileSync('out/privacy.html', 'utf8')
assert(privacy.includes('href="https://fayajnakib.com/privacy"'), 'Missing privacy canonical')
assert(privacy.includes('Privacy Policy') && privacy.includes('EmailJS') && privacy.includes('GitHub Pages'), 'Missing privacy disclosure')
assert(!privacy.includes('noindex, follow'), 'Privacy page must remain indexable')
assert(html.includes('href="/privacy"'), 'Missing privacy link')
console.log('PASS: export privacy, public positioning, contact configuration, assets, links and metadata')
