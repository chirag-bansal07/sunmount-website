// Gallery images per system (public/products/, built by scripts/product-images.mjs
// from the 3D renders). The first image is the system's main image: it is the
// Product structured-data image and the card image on the landing pages.
// All files are 1400 × 1050 WebP. Swap in site photos under the same names.
const img = (file, alt) => ({ src: `/products/${file}.webp`, alt, width: 1400, height: 1050 })

export const PRODUCT_IMAGES = {
  'mono-rail': [
    img('mono-rail-70mm-aluminium-profile', 'MonoRail 70 mm aluminium 6063-T6 mono rail profile for tin-shed roofs'),
    img('mono-rail-70mm-end-clamp-assembly', 'Mono rail 70 mm with end clamp assembly holding a solar panel frame'),
    img('mono-rail-70mm-mid-clamp-assembly', 'Mono rail 70 mm with mid clamp assembly between two solar panels'),
    img('mono-rail-100mm-aluminium-profile', 'MonoRail 100 mm aluminium mono rail profile with 100 mm roof clearance'),
  ],
  'mini-rail': [
    img('mini-rail-100mm-aluminium-profile', 'MiniRail 100 mm aluminium mini rail profile for landscape solar panels'),
    img('mini-rail-100mm-end-clamp-assembly', 'Mini rail 100 mm with end clamp assembly'),
    img('mini-rail-100mm-mid-clamp-assembly', 'Mini rail 100 mm with mid clamp assembly'),
    img('short-rail-aluminium-profile', 'Short rail aluminium profile for narrow bays and retrofits'),
  ],
  'long-rail': [
    img('long-rail-pro-aluminium-profile', 'Long Rail Pro aluminium 6063-T6 rail profile, purlin-mounted'),
    img('long-rail-pro-end-clamp-assembly', 'Long rail with end clamp assembly and self-drilling screw fixing'),
    img('long-rail-pro-mid-clamp-assembly', 'Long rail with mid clamp assembly and self-drilling screw fixing'),
    img('long-rail-ultra-aluminium-profile', 'Long Rail Ultra heavy-duty aluminium rail profile'),
  ],
  'standing-seam': [
    img('standing-seam-55mm-solar-clamp', 'Standing seam 55 mm aluminium solar clamp, no roof drilling'),
    img('standing-seam-55mm-end-clamp-assembly', 'Standing seam clamp with end clamp assembly'),
    img('standing-seam-55mm-mid-clamp-assembly', 'Standing seam clamp with mid clamp assembly'),
    img('standing-seam-100mm-pro-solar-clamp', 'Standing seam 100 mm Pro aluminium solar clamp for tall seams'),
  ],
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
