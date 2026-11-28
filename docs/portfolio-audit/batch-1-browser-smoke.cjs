// Optional local audit runner. Dependencies live in TEMP, never the site bundle.
const fs = require('node:fs')
const path = require('node:path')
const http = require('node:http')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const toolsRoot = path.join(process.env.TEMP, 'portfolio-batch1-tools/node_modules')
const { chromium } = require(path.join(toolsRoot, 'playwright-core'))
const axe = fs.readFileSync(path.join(toolsRoot, 'axe-core/axe.min.js'), 'utf8')
const root = path.resolve('out')
const evidence = { checkedAt: new Date().toISOString(), exportedHtmlSha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'index.html'))).digest('hex'), cases: [], externalRequestsBlocked: process.env.PORTFOLIO_SMOKE_EXTERNAL !== 'allow', emailRequests: 0 }
const types = { '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.json': 'application/json' }
const server = http.createServer((req, res) => {
  let filename = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://local').pathname))
  if (filename === root) filename = path.join(root, 'index.html')
  if (!fs.existsSync(filename) && fs.existsSync(filename + '.html')) filename += '.html'
  if (!filename.startsWith(root + path.sep)) { res.writeHead(403); return res.end() }
  if (!fs.existsSync(filename) || !fs.statSync(filename).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/html' }); return res.end(fs.readFileSync(path.join(root, '404.html')))
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(filename)] || 'application/octet-stream' })
  fs.createReadStream(filename).pipe(res)
})

async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const origin = process.env.PORTFOLIO_SMOKE_ORIGIN || `http://127.0.0.1:${server.address().port}`
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  try {
    if (process.env.PORTFOLIO_SMOKE_CONTACT_ONLY === '1') {
      await checkContact(browser, origin)
      evidence.status = 'PASS'
      return
    }
    for (const mode of ['normal', 'no-js', 'failed-scripts', 'delayed-scripts', 'reduced-motion']) {
      for (const width of (mode === 'normal' ? [320, 375, 768, 1024, 1440] : [375])) {
        for (const theme of ['light', 'dark']) {
          const context = await browser.newContext({ viewport: { width, height: 900 }, javaScriptEnabled: mode !== 'no-js', colorScheme: theme, reducedMotion: mode === 'reduced-motion' ? 'reduce' : 'no-preference' })
          const page = await context.newPage()
          const errors = []
          const consoleErrors = []
          page.on('pageerror', error => errors.push(error.name))
          page.on('console', message => { if (message.type() === 'error' && !message.text().includes('net::ERR_FAILED')) consoleErrors.push(message.text().includes('hydration') ? 'hydration' : 'console error') })
          let releaseScripts
          const gate = new Promise(resolve => { releaseScripts = resolve })
          await page.route('**/*', async route => {
            const url = route.request().url()
            if (!url.startsWith(origin)) {
              if (url.includes('emailjs')) evidence.emailRequests++
              return process.env.PORTFOLIO_SMOKE_EXTERNAL === 'allow' ? route.continue() : route.abort()
            }
            if (route.request().resourceType() === 'script') {
              if (mode === 'failed-scripts') return route.abort()
              if (mode === 'delayed-scripts') await gate
            }
            return route.continue()
          })
          await page.goto(origin, { waitUntil: 'commit' })
          await page.locator('#contact').waitFor({ state: 'attached' })
          if (mode === 'delayed-scripts') {
            assert.equal(await page.locator('html').evaluate(el => el.classList.contains('portfolio-enhanced')), false)
            await checkContent(page)
            releaseScripts()
          }
          if (['normal', 'reduced-motion', 'delayed-scripts'].includes(mode)) {
            await page.waitForFunction(() => document.documentElement.classList.contains('portfolio-enhanced'))
          }
          await page.waitForTimeout(500)
          await checkContent(page)
          await page.keyboard.press('Tab')
          assert(await page.locator('.skip-link').evaluate(el => el === document.activeElement), 'Skip link is not first keyboard target')
          const requestCv = page.locator('a[href="#contact"]').filter({ hasText: /^Request CV$/ }).filter({ visible: true }).first()
          assert.equal(await requestCv.getAttribute('target'), null)
          await requestCv.click()
          assert.equal(new URL(page.url()).hash, '#contact')
          assert.equal(await page.locator('a[href^="tel:"]').count(), 0)
          const interactive = ['normal', 'reduced-motion', 'delayed-scripts'].includes(mode)
          if (width < 1024) {
            if (interactive) {
              const menu = page.locator('button[aria-controls="mobile-navigation"]')
              await menu.click()
              await page.waitForFunction(() => document.querySelector('button[aria-controls="mobile-navigation"]').getAttribute('aria-expanded') === 'true')
              assert.equal(await menu.getAttribute('aria-expanded'), 'true')
              await page.keyboard.press('Escape')
              await page.waitForFunction(() => document.querySelector('button[aria-controls="mobile-navigation"]').getAttribute('aria-expanded') === 'false')
              assert.equal(await menu.getAttribute('aria-expanded'), 'false')
              assert(await menu.evaluate(el => el === document.activeElement))
              await menu.click()
              await page.locator('#mobile-navigation a[href="#projects"]').click()
              await page.waitForFunction(() => document.querySelector('button[aria-controls="mobile-navigation"]').getAttribute('aria-expanded') === 'false')
              assert.equal(await menu.getAttribute('aria-expanded'), 'false')
            } else {
              await page.locator('nav details summary').click()
              await page.locator('nav details a[href="#projects"]').click()
              assert(await page.locator('nav details').evaluate(el => el.open))
              assert.equal(await page.locator('#contact button[type="submit"]').isDisabled(), true)
            }
          }
          await page.locator('#projects > div > details > summary').click()
          if (interactive) {
            if (width < 1024) await page.getByRole('button', { name: 'Open navigation menu' }).click()
            const toggle = page.getByRole('switch').filter({ visible: true }).first()
            const before = await toggle.getAttribute('aria-checked')
            await toggle.click()
            await page.waitForFunction(value => [...document.querySelectorAll('[role="switch"]')].filter(el => el.getClientRects().length).every(el => el.getAttribute('aria-checked') !== value), before)
            assert.notEqual(await toggle.getAttribute('aria-checked'), before)
            await toggle.click()
            await page.waitForFunction(value => [...document.querySelectorAll('[role="switch"]')].filter(el => el.getClientRects().length).every(el => el.getAttribute('aria-checked') === value), before)
            if (width < 1024) await page.keyboard.press('Escape')
            const courses = page.locator('#certifications button[aria-expanded]').first()
            await courses.click()
            await page.waitForFunction(() => document.querySelector('#certifications button[aria-expanded]').getAttribute('aria-expanded') === 'true')
            assert.equal(await courses.getAttribute('aria-expanded'), 'true')
          }
          for (const id of ['case-isort', 'case-basha-ledger']) {
            await page.locator('#' + id + ' summary').focus()
            await page.keyboard.press('Enter')
            assert(await page.locator('#' + id).evaluate(el => el.open), 'Native case-study disclosure failed')
          }
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)
          assert.equal(overflow, false, 'Horizontal overflow')
          assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://fayajnakib.com/')
          assert.equal(await page.locator('img').first().evaluate(el => el.complete && el.naturalWidth > 0), true)
          let violations = []
          if (width === 375 && interactive) {
            // Theme colors transition for 300ms; audit their settled state.
            await page.waitForTimeout(700)
            await page.addScriptTag({ content: axe })
            const result = await page.evaluate(async () => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }))
            violations = result.violations.map(v => ({ id: v.id, impact: v.impact, count: v.nodes.length, targets: v.nodes.map(node => node.target) }))
          }
          evidence.cases.push({ mode, width, theme, contentVisible: true, requestCv: 'PASS', skipLink: 'PASS', overflow, pageErrors: errors, consoleErrors, accessibilityScanned: width === 375 && interactive, accessibilityViolations: violations })
          assert.equal(errors.length, 0, 'Browser exception')
          assert.equal(consoleErrors.length, 0, 'Unexpected console error')
          assert.equal(violations.length, 0, 'Accessibility violations')
          await context.close()
        }
      }
    }
    const reflow = await browser.newContext({ viewport: { width: 1280, height: 900 } })
    const reflowPage = await reflow.newPage()
    await reflowPage.goto(origin, { waitUntil: 'networkidle' })
    await reflowPage.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    assert(await reflowPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '200% text resizing causes overflow')
    await checkContent(reflowPage)
    evidence.textResize200Percent = 'PASS at 1280px; 320px cases separately cover reflow width'
    await reflow.close()
    await checkContact(browser, origin)
    await checkRefinements(browser, origin)
    assert.equal(evidence.emailRequests, 0)
    evidence.status = 'PASS'
  } finally {
    await browser.close()
    server.close()
    fs.writeFileSync(process.env.PORTFOLIO_SMOKE_OUTPUT || 'docs/portfolio-audit/batch-1-browser-results.json', JSON.stringify(evidence, null, 2) + '\n')
  }
}

async function checkContact(browser, origin) {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 } })
  let responseMode = 'success'
  let releaseResponse
  const requests = []
  await context.route('**/*', async route => {
    const request = route.request()
    if (request.url() === 'https://api.emailjs.com/api/v1.0/email/send') {
      assert.equal(request.method(), 'POST')
      requests.push(request.postDataJSON())
      if (responseMode === 'network') return route.abort()
      if (responseMode === 'hold') await new Promise(resolve => { releaseResponse = resolve })
      return route.fulfill({ status: responseMode === 'error' ? 400 : responseMode === 'rate' ? 429 : 200, contentType: 'text/plain', body: responseMode === 'error' ? 'Private provider details must not be displayed' : 'OK' })
    }
    return request.url().startsWith(origin) ? route.continue() : route.abort()
  })
  const page = await context.newPage()
  const start = async () => {
    await page.goto(origin, { waitUntil: 'networkidle' })
    await page.waitForFunction(() => !document.querySelector('#contact fieldset').disabled)
  }
  const fill = async () => {
    await page.locator('#contact-name').fill('Portfolio Test')
    await page.locator('#contact-email').fill('portfolio-test@example.invalid')
    await page.locator('#contact-subject').fill('Mock submission only')
    await page.locator('#contact-message').fill('Automated local mock. Never deliver this message.')
  }
  const send = () => page.locator('#contact button[type="submit"]').click()
  try {
    await start()
    await send()
    assert.equal(requests.length, 0)
    assert.equal(await page.locator('#contact-name').evaluate(el => el.validity.valueMissing), true)
    await fill()
    await page.locator('#contact-email').fill('invalid')
    await send()
    assert.equal(requests.length, 0)
    assert.equal(await page.locator('#contact-email').evaluate(el => el.validity.typeMismatch), true)
    await fill()
    await page.locator('#contact-website').evaluate(el => { el.value = 'spam' })
    await send()
    await page.locator('#contact [role="alert"]').waitFor()
    assert.equal(requests.length, 0)
    await page.locator('#contact-website').evaluate(el => { el.value = '' })
    responseMode = 'hold'
    await send()
    await page.waitForFunction(() => document.querySelector('#contact fieldset').disabled)
    assert.equal(await page.locator('#contact button[type="submit"]').textContent(), 'Sending…')
    while (!releaseResponse) await page.waitForTimeout(10)
    releaseResponse()
    await page.getByRole('status').filter({ hasText: 'Your message has been submitted' }).waitFor()
    assert.equal(requests.length, 1, 'No automatic reply request is allowed')
    assert.deepEqual(Object.keys(requests[0]).sort(), ['service_id', 'template_id', 'template_params', 'user_id'])
    assert.deepEqual(Object.keys(requests[0].template_params).sort(), ['email', 'message', 'name', 'subject'])
    const config = JSON.parse(fs.readFileSync('data/contact.json', 'utf8'))
    assert.equal(requests[0].template_id, config.templateId)
    assert.equal(requests[0].service_id, config.serviceId)
    assert.equal(requests[0].user_id, config.publicKey)
    assert.equal(await page.locator('#contact-message').inputValue(), '')
    await fill()
    await send()
    await page.locator('#contact [role="alert"]').filter({ hasText: 'Please wait 30 seconds' }).waitFor()
    assert.equal(requests.length, 1)
    for (const mode of ['error', 'rate', 'network']) {
      responseMode = mode
      await start()
      await fill()
      await send()
      await page.locator('#contact [role="alert"]').waitFor()
      assert(!(await page.locator('#contact [role="alert"]').textContent()).includes('Private provider details'))
      assert((await page.locator('#contact-message').inputValue()).length > 0)
      assert.equal(await page.locator('#contact button[type="submit"]').isDisabled(), false)
    }
    evidence.contact = { status: 'PASS', mockedRequests: requests.length, realMessages: 0, checks: ['required fields', 'email validation', 'honeypot', 'loading', 'success', 'fixed template', 'no automatic replies', 'attempt throttling', 'HTTP error', 'rate limit', 'network error'] }
  } finally {
    await context.close()
  }
}

async function checkRefinements(browser, origin) {
  const results = []
  for (const [width, theme, javaScriptEnabled] of [[375, 'light', true], [768, 'light', true], [1440, 'dark', true], [375, 'dark', false]]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, javaScriptEnabled })
    const page = await context.newPage()
    await context.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort())
    try {
      await page.goto(origin, { waitUntil: 'networkidle' })
      assert.equal(await page.locator('#skills h3').count(), 6)
      assert.equal(await page.locator('#awards h3').count(), 6)
      assert.ok(await page.locator('#awards').evaluate(el => !!(el.compareDocumentPosition(document.querySelector('#certifications')) & Node.DOCUMENT_POSITION_FOLLOWING)))
      await page.locator('#awards').getByRole('heading', { name: "Vice Chancellor's Award", exact: true }).waitFor()
      assert.match(await page.locator('#awards').innerText(), /Fall 2022/)
      assert.match(await page.locator('#awards').innerText(), /World Finals — Volunteer/)
      assert.match(await page.locator('#awards').innerText(), /Participated in four consecutive ICPC competition seasons, earning two Honorable Mentions/)
      assert.match(await page.locator('#awards').innerText(), /2020–2024/)
      const emailIcon = page.locator('header a[aria-label="Email — contact form"]')
      assert.equal(await emailIcon.getAttribute('href'), '#contact')
      assert.equal(await emailIcon.getAttribute('target'), null)
      assert.equal(await emailIcon.getAttribute('title'), 'Email — contact form')
      assert.equal(await page.locator('header a[aria-label="GitHub"]').getAttribute('href'), 'https://github.com/Fayaj-Nakib')
      assert.equal(await page.locator('header a[aria-label="LinkedIn"]').getAttribute('href'), 'https://www.linkedin.com/in/fayajnakib/')
      await emailIcon.click()
      await page.locator('#contact form').waitFor()
      assert.equal(new URL(page.url()).hash, '#contact')
      assert.equal(await page.getByRole('button', { name: /^View certificate:/i }).count(), 0)
      const columns = await page.locator('#skills > div.grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)
      assert.equal(columns, width >= 1024 ? 3 : width >= 768 ? 2 : 1)
      assert.equal(await page.locator('footer a').count(), 3)
      assert(await page.locator('footer').innerText().then(text => text.includes(String(new Date().getUTCFullYear()))))
      for (const id of ['name', 'email', 'subject', 'message']) assert(await page.locator('#contact-' + id).getAttribute('placeholder'))
      if (process.env.PORTFOLIO_SMOKE_SCREENSHOTS && width !== 768) {
        const dir = process.env.PORTFOLIO_SMOKE_SCREENSHOTS
        fs.mkdirSync(dir, { recursive: true })
        for (const section of ['skills', 'contact']) await page.locator('#' + section).screenshot({ path: path.join(dir, `${section}-${width}-${theme}.png`) })
      }
      await page.locator('footer a[href="/privacy"]').click()
      await page.getByRole('heading', { name: 'Privacy Policy', exact: true }).waitFor()
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://fayajnakib.com/privacy')
      assert(!(await page.title()).includes('Page not found'))
      assert(await page.locator('main').isVisible())
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
      let violations = []
      if (javaScriptEnabled) {
        await page.addScriptTag({ content: axe })
        violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })).violations.map(v => v.id))
        assert.deepEqual(violations, [])
      }
      await page.getByRole('link', { name: '← Portfolio' }).click()
      await page.locator('#contact').waitFor()
      results.push({ width, theme, javaScriptEnabled, columns, privacy: 'PASS', accessibilityScanned: javaScriptEnabled, violations })
    } finally {
      await context.close()
    }
  }
  evidence.refinements = results
}

async function checkContent(page) {
  for (const selector of ['h1', '#about h2', '#experience h2', '#projects h2', '#skills h2', '#education h2', '#awards h2', '#contact h2']) {
    const visible = await page.locator(selector).evaluate(el => {
      for (let node = el; node; node = node.parentElement) {
        const style = getComputedStyle(node)
        if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return false
      }
      return el.getBoundingClientRect().height > 0
    })
    assert(visible, `Content hidden: ${selector}`)
  }
}
main().then(() => console.log('PASS: browser smoke matrix; sanitized evidence saved')).catch(error => {
  server.close()
  console.error(error.stack.split('\n').slice(0, 5).join('\n'))
  process.exitCode = 1
})
