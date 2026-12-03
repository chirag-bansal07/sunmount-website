// Gallery images per system: every variant's mid- and end-clamp assembly and its
// rail profile (or seam clamp), rendered from the 3D models on the site's dark
// background. Built by scripts/product-images.mjs from the renders named in
// `render`. The first image is the system's main image: it is the Product
// structured-data image and the card image on the landing pages.
// Files: /gallery/<name>.webp (1400 × 1050) plus -800 and -480 widths for srcset.
// To swap in site photos, keep the file names and nothing else has to change.
const img = (render, name, variant, caption, alt) => ({
  src: `/gallery/${name}.webp`,
  srcSet: `/gallery/${name}-480.webp 480w, /gallery/${name}-800.webp 800w, /gallery/${name}.webp 1400w`,
  thumb: `/gallery/${name}-480.webp`,
  alt, caption, variant, render, width: 1400, height: 1050,
})

// [variant id, variant name, file-name stem] → mid clamp, end clamp, then the bare part.
const rails = (slug, list) => list.flatMap(([id, name, stem]) => [
  img(`${slug}--${id}--mid-clamp`, `${stem}-mid-clamp-assembly`, id, `${name} · Mid clamp assembly`, `${name} aluminium solar rail with mid clamp assembly`),
  img(`${slug}--${id}--end-clamp`, `${stem}-end-clamp-assembly`, id, `${name} · End clamp assembly`, `${name} aluminium solar rail with end clamp assembly`),
  img(`${slug}--${id}`, `${stem}-aluminium-profile`, id, `${name} · Rail profile`, `${name} aluminium 6063-T6 rail profile`),
])

const seams = (slug, list) => list.flatMap(([id, name, stem]) => [
  img(`${slug}--${id}--mid-clamp`, `${stem}-mid-clamp-assembly`, id, `${name} · Mid clamp assembly`, `${name} solar clamp with mid clamp assembly`),
  img(`${slug}--${id}--end-clamp`, `${stem}-end-clamp-assembly`, id, `${name} · End clamp assembly`, `${name} solar clamp with end clamp assembly`),
  img(`${slug}--${id}`, `${stem}-solar-clamp`, id, `${name} · Seam clamp`, `${name} aluminium standing seam clamp, no roof drilling`),
])

export const PRODUCT_IMAGES = {
  'mono-rail': rails('mono-rail', [
    ['mono-100', 'MonoRail 100mm', 'mono-rail-100mm'],
    ['mono-70', 'MonoRail 70mm', 'mono-rail-70mm'],
    ['mono-65', 'MonoRail 65mm', 'mono-rail-65mm'],
    ['mono-100-pro', 'MonoRail 100mm Pro', 'mono-rail-100mm-pro'],
  ]),
  'mini-rail': rails('mini-rail', [
    ['mini-100', 'MiniRail 100mm', 'mini-rail-100mm'],
    ['mini-70', 'MiniRail 70mm', 'mini-rail-70mm'],
    ['mini-short', 'Short Rail', 'short-rail'],
  ]),
  'long-rail': rails('long-rail', [
    ['long-ultra', 'Long Rail Ultra', 'long-rail-ultra'],
    ['long-lite', 'Long Rail Light', 'long-rail-light'],
    ['long-pro', 'Long Rail Pro', 'long-rail-pro'],
  ]),
  'standing-seam': seams('standing-seam', [
    ['seam-55', 'Standing Seam 55mm', 'standing-seam-55mm'],
    ['seam-100-pro', 'Standing Seam 100mm Pro', 'standing-seam-100mm-pro'],
    ['seam-70-t1', 'Standing Seam 70mm Type 1', 'standing-seam-70mm-type-1'],
    ['seam-70-t2', 'Standing Seam 70mm Type 2', 'standing-seam-70mm-type-2'],
  ]),
}

// Per-page share image (1200 × 630), where one exists.
export const OG_IMAGES = {
  '/products/mono-rail': '/og/mono-rail.jpg',
  '/products/mini-rail': '/og/mini-rail.jpg',
  '/products/long-rail': '/og/long-rail.jpg',
  '/products/standing-seam': '/og/standing-seam.jpg',
  '/aluminium-solar-structure': '/og/aluminium-solar-structure.jpg',
  '/tin-shed-solar-structure': '/og/tin-shed-solar-structure.jpg',
  '/solar-structure-price': '/og/solar-structure-price.jpg',
  '/solar-mounting-structure': '/og/solar-mounting-structure.jpg',
}
