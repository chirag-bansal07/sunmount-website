// Renders a 2400×1800 transparent PNG of every variant + clamp assembly in
// src/data/products.js, using the site's own 3D scene (materials, lights, HDRI).
//
//   1. npm run dev -- --port 5179          (serves scripts/render/render.html)
//   2. node scripts/render/render-products.mjs product-renders [name-filter]
//
// Needs puppeteer-core (`npm i -D puppeteer-core`, not a site dependency) and
// Microsoft Edge; EDGE_PATH overrides the executable location.
import puppeteer from 'puppeteer-core'
import { PRODUCTS } from '../../src/data/products.js'

const OUT = process.argv[2] || 'product-renders'
const only = process.argv[3] // optional substring filter
const jobs = []
for (const p of PRODUCTS) for (const v of p.variants) {
  jobs.push({ file: `${p.slug}--${v.id}`, model: v.model, label: `${p.name} / ${v.name}` })
  for (const a of v.assemblyModels ?? []) {
    const suffix = /end/i.test(a.label) ? 'end-clamp' : 'mid-clamp'
    jobs.push({ file: `${p.slug}--${v.id}--${suffix}`, model: a.model, label: `${p.name} / ${v.name} / ${a.label}` })
  }
}
const todo = only ? jobs.filter(j => j.file.includes(only)) : jobs
console.log(`${todo.length} renders`)

const browser = await puppeteer.launch({ executablePath: process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: false, protocolTimeout: 90000, args: ['--window-size=1260,1000', '--hide-scrollbars'] })
const page = await browser.newPage()
await page.setViewport({ width: 1200, height: 900, deviceScaleFactor: 2 })
await page.bringToFront()
const failed = []
for (const j of todo) {
  const extra = j.model === 'FrpWalkway' ? '&pitch=0.95&yaw=0.35' : ''
  const url = `http://127.0.0.1:5179/scripts/render/render.html?model=${j.model}${extra}`
  try {
    await page.goto(url, { waitUntil: 'load' })
    await page.waitForFunction('window.__ready === true', { timeout: 60000 })
    await new Promise(r => setTimeout(r, 150))
    await page.screenshot({ path: `${OUT}/${j.file}.png`, type: 'png', omitBackground: true })
    console.log('ok ', j.file)
  } catch (e) { failed.push(j.file); console.log('FAIL', j.file, e.message.split('\n')[0]) }
}
await browser.close()
if (failed.length) { console.log('failed:', failed.join(', ')); process.exit(1) }
