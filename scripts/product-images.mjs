// One-off asset step, run by hand after scripts/render/render-products.mjs:
//
//   node scripts/product-images.mjs gallery   product-page gallery (public/gallery/*.webp)
//   node scripts/product-images.mjs og        1200×630 share image per page (public/og/*.jpg)
//
// The gallery list (which render becomes which file) lives in src/data/productImages.js.
// Renders are transparent PNGs in product-renders/png/; each is trimmed and placed on the
// site's dark background with the same orange glow as the 3D viewer, then written at
// 1400, 800 and 480 px wide. Replace them with site photos when they arrive: keep the
// output file names and nothing else has to change.
import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { PRODUCT_IMAGES } from '../src/data/productImages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(root, 'product-renders', 'png')
const PUB = path.join(root, 'public')
const step = process.argv[2] || 'gallery'

const kb = async f => ((await stat(f)).size / 1024).toFixed(0) + ' KB'
const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const W = 1400, H = 1050
const BACKDROP = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="a" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#1A2340"/><stop offset="0.55" stop-color="#10162A"/><stop offset="1" stop-color="#0A0E1A"/></radialGradient>
    <radialGradient id="b" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#E05540" stop-opacity="0.2"/><stop offset="1" stop-color="#E05540" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#a)"/>
  <ellipse cx="${W / 2}" cy="${H * 0.8}" rx="${W * 0.42}" ry="${H * 0.2}" fill="url(#b)"/>
</svg>`)

if (step === 'gallery') {
  const out = path.join(PUB, 'gallery')
  await mkdir(out, { recursive: true })
  for (const list of Object.values(PRODUCT_IMAGES)) {
    for (const im of list) {
      const name = path.basename(im.src, '.webp')
      const trimmed = await sharp(path.join(SRC, im.render + '.png')).trim({ threshold: 1 }).toBuffer()
      const art = await sharp(trimmed).resize({ width: 1000, height: 760, fit: 'inside' }).toBuffer()
      const m = await sharp(art).metadata()
      const full = await sharp(BACKDROP)
        .composite([{ input: art, left: Math.round((W - m.width) / 2), top: Math.round((H - m.height) / 2) + 16 }])
        .png().toBuffer()
      await sharp(full).webp({ quality: 82 }).toFile(path.join(out, `${name}.webp`))
      for (const w of [800, 480]) await sharp(full).resize({ width: w }).webp({ quality: 78 }).toFile(path.join(out, `${name}-${w}.webp`))
      console.log(`gallery/${name}.webp  ${await kb(path.join(out, `${name}.webp`))}`)
    }
  }
}

// Share cards: [output, title lines, sub line, render]
const OG = [
  ['mono-rail', ['Mono Rail', 'Solar Structure'], 'Aluminium 6063-T6 · tin-shed roofs', 'mono-rail--mono-70--mid-clamp'],
  ['mini-rail', ['Mini Rail', 'Solar Structure'], 'Low-profile aluminium rail', 'mini-rail--mini-100--mid-clamp'],
  ['long-rail', ['Long Rail', 'Solar Structure'], 'Purlin-mounted aluminium rail', 'long-rail--long-pro--mid-clamp'],
  ['standing-seam', ['Standing Seam', 'Solar Clamps'], 'Zero roof drilling', 'standing-seam--seam-55--mid-clamp'],
  ['aluminium-solar-structure', ['Aluminium Solar', 'Structure'], 'Mono, Mini & Long Rail · made in Sirsa', 'mono-rail--mono-100--mid-clamp'],
  ['tin-shed-solar-structure', ['Solar Structure', 'for Tin Shed'], 'Rails and clamps for metal roofs', 'mono-rail--mono-70--end-clamp'],
  ['solar-structure-price', ['Solar Structure', 'Price per Watt'], 'Aluminium rails · India 2026', 'mini-rail--mini-70--mid-clamp'],
  ['solar-mounting-structure', ['Solar Mounting', 'Structure Guide'], 'Types for Indian roofs', 'long-rail--long-ultra--mid-clamp'],
]

if (step === 'og') {
  await mkdir(path.join(PUB, 'og'), { recursive: true })
  for (const [name, title, sub, render] of OG) {
    const out = path.join(PUB, 'og', name + '.jpg')
    const trimmed = await sharp(path.join(SRC, render + '.png')).trim({ threshold: 1 }).toBuffer()
    const art = await sharp(trimmed).resize({ width: 390, height: 480, fit: 'inside' }).toBuffer()
    const meta = await sharp(art).metadata()
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#E05540"/><stop offset="1" stop-color="#E8923A"/></linearGradient></defs>
      <rect width="1200" height="630" fill="#060912"/>
      <rect width="1200" height="8" fill="url(#g)"/>
      <rect x="700" y="50" width="440" height="530" rx="14" fill="#ffffff"/>
      <text x="70" y="150" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" fill="#E8923A" letter-spacing="4">SUNMOUNT®</text>
      ${title.map((t, i) => `<text x="70" y="${250 + i * 72}" font-family="Arial, Helvetica, sans-serif" font-size="60" font-weight="900" fill="#F4F6FB">${xml(t)}</text>`).join('')}
      <text x="70" y="${250 + title.length * 72 - 6}" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#AEB6C8">${xml(sub)}</text>
      <text x="70" y="560" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#7C8598">sunmount.in · Sirsa, Haryana, India</text>
    </svg>`
    await sharp(Buffer.from(svg))
      .composite([{ input: art, left: 700 + Math.round((440 - meta.width) / 2), top: 50 + Math.round((530 - meta.height) / 2) }])
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(out)
    console.log(`og/${name}.jpg  ${await kb(out)}`)
  }
}
