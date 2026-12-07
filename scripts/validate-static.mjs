import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { SEO_ROUTES, BASE_URL } from '../src/seoData.js'

const baseline = '3e5bb35fc4aea61d58f9e7087d077cc43d624440'
const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
const expected = Object.values(SEO_ROUTES).map(meta => meta.canonical === '/' ? BASE_URL : `${BASE_URL}${meta.canonical}`)
assert.deepEqual(locations.sort(), expected.sort(), 'Sitemap route parity')

for (const meta of Object.values(SEO_ROUTES)) {
  const file = meta.canonical === '/' ? 'dist/index.html' : `dist${meta.canonical}/index.html`
  const html = readFileSync(file, 'utf8')
  assert.doesNotMatch(html, /Claude Certified Architect|\bCCA\b|conferred|Graduate Certificate|Lab · JHU/i)
  const title = html.match(/<title>(.*?)<\/title>/)?.[1].replaceAll('&amp;', '&').replaceAll('&quot;', '"')
  assert.equal(title, meta.title, `${file} title`)
  const description = html.match(/<meta name="description" content="(.*?)"/)?.[1].replaceAll('&amp;', '&').replaceAll('&quot;', '"')
  assert.equal(description, meta.description, `${file} description`)
  const canonical = html.match(/<link rel="canonical" href="(.*?)"/)?.[1]
  assert.equal(canonical, meta.canonical === '/' ? BASE_URL : `${BASE_URL}${meta.canonical}`)
  assert.equal((html.match(/id="route-structured-data"/g) || []).length, meta.structuredData ? 1 : 0, `${file} schema count`)
  const schema = html.match(/<script id="route-structured-data" type="application\/ld\+json">(.*?)<\/script>/)?.[1]
  assert.deepEqual(schema ? JSON.parse(schema) : undefined, meta.structuredData, `${file} JSON-LD`)
  assert.equal((html.match(/name="description"/g) || []).length, 1)
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1)
}

const preserved = execFileSync('git', ['ls-tree', '-r', '--name-only', baseline, '--', 'src/components/papers', 'public/papers', 'public/CONTINUUM.pdf', 'public/FREIGHTMIND.pdf', 'public/professor-bone-logo.jpg', 'public/professor-bone-avatar.png', 'public/cb-radio-header.png'], { encoding: 'utf8' }).trim().split('\n')
for (const file of preserved) {
  const before = execFileSync('git', ['show', `${baseline}:${file}`], { maxBuffer: 50 * 1024 * 1024 })
  assert.ok(before.equals(readFileSync(file)), `${file} historical/artwork preservation`)
}
const launch = '.claude/launch.json'
assert.equal(createHash('sha256').update(readFileSync(launch)).digest('hex'), '20401d3bf108ade7f92e183ebd98dc3a3145629ffbed20815908786c050a5724')
assert.equal(execFileSync('git', ['ls-files', '--', launch], { encoding: 'utf8' }).trim(), '')
assert.equal(execFileSync('git', ['diff', '--cached', '--name-only', '--', launch], { encoding: 'utf8' }).trim(), '')
assert.equal(execFileSync('git', ['rev-parse', 'main'], { encoding: 'utf8' }).trim(), baseline)
assert.equal(execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim(), 'feature/professional-portfolio-evolution')
console.log(`PASS: ${Object.keys(SEO_ROUTES).length} static routes, matching sitemap, metadata and JSON-LD; ${preserved.length} historical/artwork files byte-identical; launch file unchanged and untracked; main unchanged.`)
