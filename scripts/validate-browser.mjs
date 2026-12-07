// Local browser QA. Uses an existing Playwright installation; adds no app dependency.
// PLAYWRIGHT_MODULE=file:///absolute/path/to/playwright/index.mjs node scripts/validate-browser.mjs
import assert from 'node:assert/strict'
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { SEO_ROUTES, BASE_URL } from '../src/seoData.js'

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4173'
const outputArgument = process.argv.find(argument => argument.startsWith('--output='))
const out = resolve(outputArgument ? outputArgument.slice('--output='.length) : 'review.local')
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ headless: true })
const report = { date: new Date().toISOString(), base, browser: browser.version(), routes: [], interactions: [], accessibility: [], errors: [], screenshots: [] }
const links = new Map()
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
// Set BLOCK_FONTS=1 to test fallbacks independently of the optional font CDN.
if (process.env.BLOCK_FONTS) {
  await context.route('https://fonts.googleapis.com/**', route => route.abort())
  await context.route('https://fonts.gstatic.com/**', route => route.abort())
}
const page = await context.newPage()
page.on('pageerror', error => report.errors.push(error.message))
let axe = null
if (process.env.AXE_PATH) axe = await readFile(process.env.AXE_PATH, 'utf8')

try {
  if (process.argv.includes('--inspect-layout')) {
    await page.setViewportSize({width:390,height:844})
    await page.goto(`${base}/continuum`, {waitUntil:'networkidle'})
    console.log(await page.evaluate(() => {
      const info = n => ({tag:n.tagName,cls:n.className,scroll:n.scrollWidth,client:n.clientWidth,rect:n.getBoundingClientRect().toJSON(),overflow:getComputedStyle(n).overflow,width:getComputedStyle(n).width})
      return {root:info(document.documentElement),body:info(document.body),bg:info(document.querySelector('.bg-layer')),elements:[...document.querySelectorAll('body *')].filter(n=>n.scrollWidth>n.clientWidth+1 || n.getBoundingClientRect().right>innerWidth+1).map(info)}
    }))
    await page.screenshot({path:resolve(out,'layout-inspect.png')})
  } else for (const width of [1440, 820, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 })
    for (const [key, meta] of Object.entries(SEO_ROUTES)) {
      const response = await page.goto(`${base}${meta.canonical}`, { waitUntil: 'networkidle' })
      assert.equal(response.status(), 200, meta.canonical)
      await page.locator('h1').first().waitFor()
      await page.evaluate(() => document.fonts.ready)
      await page.locator('img').evaluateAll(async images => {
        for (const image of images) image.loading = 'eager'
        await Promise.all(images.map(image => image.decode().catch(() => {})))
      })
      const facts = await page.evaluate(() => ({
        headings: [...document.querySelectorAll('h1')].map(n => n.textContent),
        main: document.querySelectorAll('main').length,
        descriptions: [...document.head.querySelectorAll('meta[name="description"]')].map(n => n.content),
        canonical: [...document.head.querySelectorAll('link[rel="canonical"]')].map(n => n.href),
        artworkLayout: (() => {
          const artwork = document.querySelector('.pb-logo-bg')
          const firstCard = document.querySelector('.hero-card-id, .research-context, main > .frosted-header, main > .crc-header, main > article.frosted-card')
          if (!artwork || !firstCard) return null
          const size = parseFloat(getComputedStyle(artwork).backgroundSize)
          const laptopBottom = artwork.getBoundingClientRect().top + size * (1068 / 1254)
          return { artworkSize: size, laptopBottom, cardTop: firstCard.getBoundingClientRect().top }
        })(),
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        overflowElements: [...document.querySelectorAll('body *')].filter(n => n.getBoundingClientRect().right > innerWidth + 1).slice(0,8).map(n => ({tag:n.tagName,cls:n.className,text:n.textContent.slice(0,80),right:n.getBoundingClientRect().right})),
        brokenImages: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src),
        missingAlt: [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src),
        links: [...document.querySelectorAll('a[href]')].map(a => ({ href: a.href, text: a.textContent || a.getAttribute('aria-label') || a.querySelector('img')?.alt })),
        title: document.title,
        body: document.body.innerText,
      }))
      if (facts.artworkLayout) {
        assert.ok(Math.abs(facts.artworkLayout.cardTop - facts.artworkLayout.laptopBottom) <= Math.max(12, facts.artworkLayout.artworkSize * 0.025), `${key} first card should begin near the laptop bottom: ${JSON.stringify(facts.artworkLayout)}`)
      }
      assert.equal(facts.headings.length, 1, `${key} h1 count`)
      assert.equal(facts.main, 1, `${key} main count`)
      assert.equal(facts.title, meta.title, `${key} title`)
      assert.deepEqual(facts.descriptions, [meta.description], `${key} description deduplication`)
      assert.deepEqual(facts.canonical, [new URL(meta.canonical === '/' ? BASE_URL : `${BASE_URL}${meta.canonical}`).href], `${key} canonical`)
      assert.equal(facts.overflow, false, `${key} overflow at ${width}: ${JSON.stringify(facts.overflowElements)}`)
      assert.deepEqual(facts.brokenImages, [], `${key} image loading`)
      assert.deepEqual(facts.missingAlt, [], `${key} alt attributes`)
      assert.doesNotMatch(facts.body, /Claude Certified Architect|\bCCA\b|\bConferred\b|Graduate Certificate/i)
      for (const link of facts.links) {
        assert.ok(link.text?.trim(), `${key} unnamed link: ${link.href}`)
        links.set(link.href, link)
      }
      report.routes.push({ route: meta.canonical, width, title: facts.title, h1: facts.headings[0], main: facts.main, overflow: facts.overflow, images: 'loaded', metadata: 'matched', artworkLayout: facts.artworkLayout })
      if (!key.startsWith('research/') || (key === 'research/agent-state' && width !== 820)) {
        const name = `${key.replaceAll('/', '-')}-${width}.png`
        await page.screenshot({ path: resolve(out, name) })
        report.screenshots.push(name)
        if (!key.startsWith('research/') && width !== 820) {
          const fullName = name.replace('.png', '-full.png')
          await page.screenshot({path:resolve(out,fullName),fullPage:true})
          report.screenshots.push(fullName)
        }
      }
      if (axe && width !== 820) {
        await page.evaluate(axe)
        const result = await page.evaluate(async () => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } }))
        report.accessibility.push({ route: meta.canonical, width, violations: result.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })) })
      }
    }
  }
  if (process.argv.includes('--inspect-layout')) { await browser.close(); process.exit(0) }
  // Each internal link must lead to a real route, anchor or asset, not just an SPA 200 fallback.
  const routes = new Set(Object.values(SEO_ROUTES).map(v => v.canonical))
  for (const { href } of links.values()) {
    const url = new URL(href)
    if (url.origin !== base) continue
    if (routes.has(url.pathname)) {
      if (url.hash) {
        await page.goto(href, { waitUntil: 'networkidle' })
        assert.equal(await page.locator(`[id="${decodeURIComponent(url.hash.slice(1))}"]`).count(), 1, href)
      }
    } else {
      const response = await context.request.get(href)
      assert.equal(response.status(), 200, href)
      if (url.pathname.endsWith('.pdf')) assert.ok((await response.body()).subarray(0,5).toString() === '%PDF-', href)
      else assert.fail(`Unexpected internal target: ${href}`)
    }
  }
  report.interactions.push('All collected internal routes, fragments and PDF targets resolve')

  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Portfolio', exact: true }).click()
  await page.waitForURL(`${base}/projects`)
  await page.waitForFunction(() => document.activeElement?.id === 'projects-heading')
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'projects-heading')
  await page.goBack()
  await page.waitForURL(`${base}/`)
  await page.goForward()
  await page.waitForURL(`${base}/projects`)
  report.interactions.push('SPA navigation, route-heading focus, browser back and forward')

  await page.getByRole('contentinfo').getByRole('link', { name: 'AEGIS', exact: true }).click()
  await page.waitForURL(`${base}/projects#aegis`)
  await page.waitForFunction(() => { const y=document.getElementById('aegis').getBoundingClientRect().y; return y>=68 && y<150 })
  const anchor = await page.locator('#aegis').boundingBox()
  assert.ok(anchor.y >= 68 && anchor.y < 150, `anchor offset ${anchor.y}`)
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForFunction(() => document.activeElement.id === 'aegis')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'aegis')
  report.interactions.push('Footer fragment navigation, heading clearance and direct fragment reload')

  // Event cancellation, across the routes with different link components/handlers.
  for (const [route, selector] of [['/', '.hero-actions a'], ['/projects', '.proj-body a[href^="/"]'], ['/research', '.research-index a[href^="/research/"]'], ['/about', '.pb-footer-link'], ['/continuum', '.ct-back']]) {
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle' })
    const semantics = await page.locator(selector).first().evaluate(anchor => {
      const dispatch = options => {
        let prevented
        const observe = event => { prevented = event.defaultPrevented; event.preventDefault() }
        window.addEventListener('click', observe, {once: true})
        anchor.dispatchEvent(new MouseEvent('click', {bubbles:true,cancelable:true,button:0,...options}))
        return prevented
      }
      const modified = ['ctrlKey', 'metaKey', 'shiftKey', 'altKey'].map(modifier => ({modifier, prevented:dispatch({[modifier]:true})}))
      return { modified, middlePrevented: dispatch({button:1}), href: anchor.getAttribute('href') }
    })
    assert.ok(semantics.modified.every(v => !v.prevented), `${route} modified clicks`)
    assert.equal(semantics.middlePrevented, false)
  }
  report.interactions.push('Modified-click and middle-click cancellation checks across navigation surfaces')

  await page.goto(base, { waitUntil: 'networkidle' })
  const popupPromise = context.waitForEvent('page')
  await page.locator('.hero-actions a').first().click({ modifiers: ['Meta'] })
  const popup = await popupPromise
  await popup.waitForURL(`${base}/projects`)
  await popup.waitForLoadState()
  assert.equal(new URL(popup.url()).pathname, '/projects')
  await popup.close()
  report.interactions.push('Actual modified-click opens Portfolio in a separate tab')

  await page.goto(base, { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.className), 'skip-link')
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content')
  report.interactions.push('Keyboard skip link transfers focus to main content')

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(base, { waitUntil: 'networkidle' })
  const toggle = page.getByRole('button', { name: 'Toggle menu' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Escape')
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
  assert.equal(await page.evaluate(() => document.activeElement.className), 'nav-hamburger ')
  await toggle.click()
  await page.locator('#mobile-navigation').getByRole('link', { name: 'Portfolio', exact: true }).click()
  await page.waitForURL(`${base}/projects`)
  assert.equal(await page.getByRole('button', { name: 'Toggle menu' }).getAttribute('aria-expanded'), 'false')
  report.interactions.push('Mobile menu keyboard open, Escape close/focus return and route close')

  await page.goto(`${base}/research/agent-state`, {waitUntil:'networkidle'})
  const scrollRegion = page.locator('.paper-code[data-keyboard-scroll]')
  if (await scrollRegion.count()) {
    await scrollRegion.focus()
    const beforeScroll = await scrollRegion.evaluate(node => node.scrollLeft)
    await page.keyboard.press('ArrowRight')
    await page.waitForFunction(before => document.querySelector('.paper-code').scrollLeft > before, beforeScroll)
    report.interactions.push('Historical research code block is keyboard focusable and scrollable')
  }
  await page.goto(`${base}/research`, {waitUntil:'networkidle'})
  await page.locator('.crc-corpus-practices summary').first().focus()
  await page.keyboard.press('Enter')
  assert.equal(await page.locator('.crc-corpus-practices details').first().getAttribute('open'), '')
  report.interactions.push('Research disclosure opens with the keyboard')

  for (const route of ['continuum', 'freightmind']) {
    await page.goto(`${base}/${route}`, { waitUntil: 'networkidle' })
    assert.ok(await page.locator('video').evaluate(v => v.paused), `${route} reduced motion`)
    await page.getByRole('button', { name: new RegExp(`Play ${route}`, 'i') }).click()
    await page.waitForFunction(() => !document.querySelector('video').paused)
    await page.getByRole('button', { name: new RegExp(`Pause ${route}`, 'i') }).click()
    assert.ok(await page.locator('video').evaluate(v => v.paused))
  }
  report.interactions.push('Reduced-motion video pause and manual play/pause controls on both project pages')

  await page.goto(`${base}/education`, { waitUntil: 'networkidle' })
  assert.match(await page.locator('.edu-card').first().innerText(), /Paused/)
  assert.equal(await page.locator('meta[name="description"]').count(), 1)
  await page.goto(`${base}/projects`, { waitUntil: 'networkidle' })
  assert.deepEqual(await page.locator('.projects-grid > article').evaluateAll(nodes => nodes.map(n => n.id)), ['nafisah-downs','ups','aegis','continuum','crc','newark-ai'])
  report.interactions.push('Credential correction and requested featured-work ordering')
  // Check the normal-motion path separately, then switch preferences at runtime.
  const normalContext = await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'no-preference'})
  const normalPage = await normalContext.newPage()
  normalPage.on('pageerror', error => report.errors.push(error.message))
  report.normalMotion = []
  for (const width of [1440,390]) {
    await normalPage.setViewportSize({width,height:width===390?844:1000})
    for (const route of ['/', '/continuum', '/freightmind']) {
      await normalPage.emulateMedia({reducedMotion:'no-preference'})
      await normalPage.goto(`${base}${route}`, {waitUntil:'networkidle'})
      await normalPage.waitForFunction(() => document.getAnimations().filter(animation => animation.effect.getComputedTiming().iterations !== Infinity).every(animation => animation.playState === 'finished'))
      assert.equal(await normalPage.locator('h1').evaluate(node=>getComputedStyle(node).opacity), '1')
      if (route !== '/') {
        await normalPage.waitForFunction(() => !document.querySelector('video').paused)
        await normalPage.emulateMedia({reducedMotion:'reduce'})
        await normalPage.waitForFunction(() => document.querySelector('video').paused)
      }
      report.normalMotion.push({route,width,heading:'visible',video:route==='/'?'none':'autoplay and preference change verified'})
    }
  }
  await normalContext.close()
  report.interactions.push('Normal-motion heading visibility, muted video autoplay and runtime reduced-motion changes at desktop and mobile widths')
  assert.deepEqual(report.errors, [], 'runtime exceptions')
  const violations = report.accessibility.flatMap(entry => entry.violations.map(v => ({ route: entry.route, width: entry.width, ...v })))
  report.summary = { routeViewportChecks: report.routes.length, linkTargets: links.size, runtimeErrors: report.errors.length, accessibilityViolations: violations.length, interactionGroups: report.interactions.length }
  await writeFile(resolve(out,'browser-results.json'), JSON.stringify(report,null,2))
  console.log(JSON.stringify(report.summary,null,2))
  if (violations.length) {
    console.log(JSON.stringify(violations.map(v => ({route:v.route,width:v.width,id:v.id,nodes:v.nodes.map(n=>n.target)})),null,2))
    process.exitCode = 1
  }
} catch (error) {
  await page.screenshot({path: resolve(out, 'failure.png')}).catch(() => {})
  report.failure = error.stack
  await writeFile(resolve(out,'browser-results.json'), JSON.stringify(report,null,2))
  throw error
} finally {
  await browser.close()
}
