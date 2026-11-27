import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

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
assert(!/mailto:|api\.emailjs\.com/.test(html), 'Private contact or form service reintroduced')
assert(!person.email && !person.address, 'Personal contact structured data reintroduced')
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))
for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
  assert(ids.has(target), `Missing fragment target: ${target}`)
}
for (const [, asset] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
  assert(fs.existsSync(path.join('out', decodeURIComponent(asset).replaceAll('&amp;', '&'))), 'Missing local homepage asset')
}
const certificates = JSON.parse(fs.readFileSync('data/certifications.json', 'utf8'))
function check(value) {
  if (typeof value === 'string' && value.startsWith('/') && value.endsWith('.pdf')) {
    assert(fs.existsSync(path.join('out', value)), 'Missing certificate document')
  } else if (value && typeof value === 'object') Object.values(value).forEach(check)
}
check(certificates)
console.log('PASS: export assets, fragment links, canonical domain, visible HTML and withheld-document checks')
