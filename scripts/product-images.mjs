// One-off asset step (run by hand: `node scripts/product-images.mjs`).
// Turns the 3D renders in product-renders/ into the product-page gallery
// images (public/products/*.webp) and one 1200×630 share image per page
// (public/og/*.jpg). Replace the renders with site photos when they arrive:
// keep the output file names and nothing else has to change.
import sharp from 'sharp'
import { mkdir, stat, copyFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(root, 'product-renders')
const PUB = path.join(root, 'public')

// slug → [source render, output name]; the first image is the page's main image.
const GALLERY = {
  'mono-rail': [
    ['mono-rail--mono-70.jpg', 'mono-rail-70mm-aluminium-profile'],
    ['mono-rail--mono-70--end-clamp.jpg', 'mono-rail-70mm-end-clamp-assembly'],
    ['mono-rail--mono-70--mid-clamp.jpg', 'mono-rail-70mm-mid-clamp-assembly'],
    ['mono-rail--mono-100.jpg', 'mono-rail-100mm-aluminium-profile'],
  ],
  'mini-rail': [
    ['mini-rail--mini-100.jpg', 'mini-rail-100mm-aluminium-profile'],
    ['mini-rail--mini-100--end-clamp.jpg', 'mini-rail-100mm-end-clamp-assembly'],
    ['mini-rail--mini-100--mid-clamp.jpg', 'mini-rail-100mm-mid-clamp-assembly'],
    ['mini-rail--mini-short.jpg', 'short-rail-aluminium-profile'],
  ],
  'long-rail': [
    ['long-rail--long-pro.jpg', 'long-rail-pro-aluminium-profile'],
    ['long-rail--long-pro--end-clamp.jpg', 'long-rail-pro-end-clamp-assembly'],
    ['long-rail--long-pro--mid-clamp.jpg', 'long-rail-pro-mid-clamp-assembly'],
    ['long-rail--long-ultra.jpg', 'long-rail-ultra-aluminium-profile'],
  ],
  'standing-seam': [
    ['standing-seam--seam-55.jpg', 'standing-seam-55mm-solar-clamp'],
    ['standing-seam--seam-55--end-clamp.jpg', 'standing-seam-55mm-end-clamp-assembly'],
    ['standing-seam--seam-55--mid-clamp.jpg', 'standing-seam-55mm-mid-clamp-assembly'],
    ['standing-seam--seam-100-pro.jpg', 'standing-seam-100mm-pro-solar-clamp'],
  ],
}

// Share cards: [output, title lines, sub line, render]
const OG = [
  ['mono-rail', ['Mono Rail', 'Solar Structure'], 'Aluminium 6063-T6 · tin-shed roofs', 'mono-rail--mono-70--mid-clamp.jpg'],
  ['mini-rail', ['Mini Rail', 'Solar Structure'], 'Low-profile aluminium rail', 'mini-rail--mini-100--mid-clamp.jpg'],
  ['long-rail', ['Long Rail', 'Solar Structure'], 'Purlin-mounted aluminium rail', 'long-rail--long-pro--mid-clamp.jpg'],
  ['standing-seam', ['Standing Seam', 'Solar Clamps'], 'Zero roof drilling', 'standing-seam--seam-55--mid-clamp.jpg'],
  ['aluminium-solar-structure', ['Aluminium Solar', 'Structure'], 'Mono, Mini & Long Rail · made in Sirsa', 'mono-rail--mono-100--mid-clamp.jpg'],
  ['tin-shed-solar-structure', ['Solar Structure', 'for Tin Shed'], 'Rails and clamps for metal roofs', 'mono-rail--mono-70--end-clamp.jpg'],
  ['solar-structure-price', ['Solar Structure', 'Price per Watt'], 'Aluminium rails · India 2026', 'mini-rail--mini-70--mid-clamp.jpg'],
  ['solar-mounting-structure', ['Solar Mounting', 'Structure Guide'], 'Types for Indian roofs', 'long-rail--long-ultra--mid-clamp.jpg'],
]

const kb = async f => ((await stat(f)).size / 1024).toFixed(0) + ' KB'
const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

await mkdir(path.join(PUB, 'products'), { recursive: true })
await mkdir(path.join(PUB, 'og'), { recursive: true })
await mkdir(path.join(PUB, 'images'), { recursive: true })

for (const list of Object.values(GALLERY)) {
  for (const [src, name] of list) {
    const out = path.join(PUB, 'products', name + '.webp')
    // Renders are 2400×1800 with wide white margins: trim, then pad evenly.
    const trimmed = await sharp(path.join(SRC, src)).trim({ threshold: 12 }).toBuffer()
    await sharp(trimmed)
      .resize({ width: 1160, height: 820, fit: 'inside' })
      .extend({ top: 40, bottom: 40, left: 120, right: 120, background: '#ffffff' })
      .resize({ width: 1400, height: 1050, fit: 'contain', background: '#ffffff' })
      .webp({ quality: 80 })
      .toFile(out)
    console.log(`products/${name}.webp  ${await kb(out)}`)
  }
}

for (const [name, title, sub, render] of OG) {
  const out = path.join(PUB, 'og', name + '.jpg')
  const trimmed = await sharp(path.join(SRC, render)).trim({ threshold: 12 }).toBuffer()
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

// Image named in the LocalBusiness structured data.
await copyFile(path.join(PUB, 'factory-1600.webp'), path.join(PUB, 'images', 'sunmount-factory-sirsa.webp'))
console.log('images/sunmount-factory-sirsa.webp')
