// Lightweight product list for navigation and SEO metadata (titles, H1s,
// descriptions). Kept separate from products.js so the main bundle — which
// needs these for every route's <head> — doesn't carry the full catalogue.
// `title` is the full <title>; without it the page uses "<h1> | SunMount".
// Prices in titles and descriptions come from prices.js, never typed here.
import { PRICES, perWp } from './prices.js'

const mono = PRICES['mono-rail']

export const PRODUCT_INDEX = [
  { id: 'mono', slug: 'mono-rail', name: 'Mono Rail System',
    title: `Mono Rail Solar Structure (Monorail) – Aluminium, from ${perWp(mono.from)} | SunMount`,
    h1: "Mono Rail Solar Structure for Tin Shed Roofs",
    metaDescription: `Aluminium monorail solar structure for tin-shed and metal roofs. 70 mm from ${perWp(mono.variants['mono-70'].price)}, 100 mm ${perWp(mono.variants['mono-100'].price)}. Made in Sirsa, supplied across India. Get the price on WhatsApp.` },
  { id: 'mini', slug: 'mini-rail', name: 'Mini Rail System',
    title: "Mini Rail Solar Structure & Mounting System – Aluminium | SunMount",
    h1: "Mini Rail Solar Structure",
    metaDescription: `Mini rail solar structure in aluminium for tin-shed roofs: landscape panels, 70 mm & 100 mm clearance or Short Rail, from ${perWp(PRICES['mini-rail'].from)}, rated to 200 km/h.` },
  { id: 'long', slug: 'long-rail', name: 'Long Rail System',
    title: "Long Rail Solar Structure – Aluminium 6063-T6 Rails, Sizes & Price | SunMount",
    h1: "Long Rail Solar Structure",
    metaDescription: `Long rail solar structure: purlin-mounted aluminium 6063-T6 rails for industrial and asbestos roofs. Light, Pro & Ultra sizes, from ${perWp(PRICES['long-rail'].from)}, 200 km/h rated.` },
  { id: 'seam', slug: 'standing-seam', name: 'Standing Seam System',
    title: "Standing Seam Solar Clamp – No-Drill Metal Roof Mounting | SunMount",
    h1: "Standing Seam Solar Mounting Clamps",
    metaDescription: "Standing seam solar clamps that grip the seam with zero roof drilling. 55 mm, 70 mm (Type 1 & 2) and 100 mm Pro variants, rated to 200 km/h wind." },
  { id: 'frp', slug: 'frp-walkway', name: 'FRP Walkway',
    title: "FRP Walkway for Solar Rooftops – Sizes, Price & Specs | SunMount",
    h1: "FRP Walkway for Solar Rooftops",
    metaDescription: "FRP walkway for solar rooftops: 310 × 3660 mm anti-slip grating panels, 20 & 25 mm height, 38 × 38 mm mesh, RAL 1004 yellow, fixed with aluminium M-clamps." },
  { id: 'inclined', slug: 'inclined', name: 'Inclined System',
    h1: "Inclined Solar Mounting Structure (5°–20° Tilt)",
    metaDescription: "Inclined aluminium solar mounting structure for flat and low-pitch roofs. Adjustable 5°–20° tilt for south-facing panels on metal or asbestos roofs." },
]
