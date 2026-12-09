// Lightweight index of the keyword landing pages (titles, H1s, descriptions)
// for routes, the sitemap, navigation and the footer. Bodies live in
// landings.js, loaded only on those pages. Each page targets one search phrase:
// the phrase is in the URL, the title, the H1 and the first sentence.
// Bump `updated` whenever a page's content or the price table changes.
import { fillPrices } from './prices.js'

export const LANDING_INDEX = [
  {
    path: '/aluminium-solar-structure',
    linkText: 'Aluminium Solar Structure',
    title: 'Aluminium Solar Structure – Mono, Mini & Long Rail | Manufacturer | SunMount',
    h1: 'Aluminium Solar Mounting Structure',
    description: 'Aluminium solar structure in 6063-T6: Mono, Mini and Long Rail with sizes, prices from {min}/Wp, aluminium vs GI and wind rating. Made in Sirsa, India.',
    updated: '2026-11-13',
  },
  {
    path: '/tin-shed-solar-structure',
    linkText: 'Solar Structure for Tin Shed',
    title: 'Solar Structure for Tin Shed & Metal Roof – No-Drill Options | SunMount',
    h1: 'Solar Structure for Tin Shed and Metal Roofs',
    description: 'Solar structure for tin shed and metal roofs: which rail or clamp suits trapezoidal, standing seam and asbestos sheets, fixing details and price per Wp.',
    updated: '2026-11-13',
  },
  {
    path: '/solar-structure-price',
    linkText: 'Solar Structure Price',
    title: 'Solar Structure Price per Watt in India (2026) – Aluminium Rails | SunMount',
    h1: 'Solar Structure Price per Watt in India (2026)',
    description: 'Solar structure price per watt in India for 2026: aluminium Mono Rail from {mono70}/Wp, Mini Rail from {min}/Wp, and Long Rail, and what changes the rate.',
    updated: '2026-11-13',
  },
  {
    path: '/solar-mounting-structure',
    linkText: 'Solar Mounting Structure Guide',
    title: 'Solar Mounting Structure – Types for Indian Roofs & How to Choose | SunMount',
    h1: 'Solar Mounting Structure: Types, Roofs and How to Choose',
    description: 'Solar mounting structure types for Indian roofs: tin shed, standing seam, asbestos, RCC, ground and carport. Which structure fits each roof, compared in one table.',
    updated: '2026-11-13',
  },
  {
    path: '/export',
    linkText: 'Export',
    title: 'Aluminium Solar Mounting Structure Manufacturer & Exporter – India | SunMount',
    h1: 'Aluminium Solar Mounting Structure Manufacturer and Exporter, India',
    description: 'Aluminium solar mounting structure manufacturer and exporter in India: 100 MWp a month, minimum order 1 MWp, 3-4 week lead time, shipped by 20 ft container.',
    updated: '2026-12-09',
  },
].map(l => ({ ...l, description: fillPrices(l.description) }))
