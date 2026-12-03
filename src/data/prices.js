// Indicative prices in ₹ per watt-peak (Wp) of system size — the single source
// for the product pages, /solar-structure-price, the landing pages and the
// Product structured data (offers). Update PRICES_UPDATED with every change.
//
// Each figure is the IndiaMART listing (base, Nov 2026) plus a website markup:
// +₹0.05 below ₹1/Wp, +₹0.10 from ₹1/Wp. Keep `base` so the markup stays visible.
//   variants : price per variant id where the listing maps to one variant
//   from/to  : range across the listings for the whole system
// A system without an entry has no public price: its page shows "on request"
// and gets no Product markup (an offer-less Product is invalid for Google).
export const PRICES_UPDATED = '2026-11-13'

export const PRICES = {
  'mono-rail': {
    from: 0.75, to: 1.00,
    variants: {
      'mono-70':  { price: 0.75, base: 0.70 },
      'mono-65':  { price: 0.75, base: 0.70 },
      'mono-100': { price: 1.00, base: 0.95 },
    },
  },
  'mini-rail':     { from: 0.45, to: 0.50, base: [0.40, 0.45] },
  'long-rail': {
    from: 1.30, to: 1.70, base: [1.20, 1.40, 1.60],
    variants: { 'long-pro': { price: 1.50, base: 1.40 } },
  },
  'standing-seam': { from: 0.65, to: 0.65, base: [0.60] },
}

export const rupee = n => `₹${n.toFixed(2)}`
export const perWp = n => `${rupee(n)}/Wp`

/** "₹0.75/Wp" for a variant, or null when it has no listed price. */
export function variantPrice(slug, variantId) {
  const p = PRICES[slug]?.variants?.[variantId]
  return p ? perWp(p.price) : null
}

/** "₹0.45–₹0.50/Wp", "₹0.65/Wp" or null for a whole system. */
export function systemPrice(slug) {
  const p = PRICES[slug]
  if (!p) return null
  return p.from === p.to ? perWp(p.from) : `${rupee(p.from)}–${rupee(p.to)}/Wp`
}

/** "from ₹0.75/Wp" or null. */
export const fromPrice = slug => (PRICES[slug] ? `from ${perWp(PRICES[slug].from)}` : null)

export const PRICE_NOTE = 'Indicative price per watt-peak (Wp) of system size. The final rate depends on roof type, layout, wind zone, finish and order quantity; taxes and freight are as per the quotation.'

// Rows for the price tables on /solar-structure-price and the landing pages.
// [system, slug, listing, price text]
export const PRICE_ROWS = [
  ['Mono Rail', 'mono-rail', 'MonoRail 70 mm', variantPrice('mono-rail', 'mono-70')],
  ['Mono Rail', 'mono-rail', 'MonoRail 65 mm', variantPrice('mono-rail', 'mono-65')],
  ['Mono Rail', 'mono-rail', 'MonoRail 100 mm', variantPrice('mono-rail', 'mono-100')],
  ['Mono Rail', 'mono-rail', 'MonoRail 100 mm Pro', 'On request'],
  ['Mini Rail', 'mini-rail', 'MiniRail 70 mm / 100 mm / Short Rail', systemPrice('mini-rail')],
  ['Long Rail', 'long-rail', 'Long Rail Light / Ultra', `${rupee(PRICES['long-rail'].from)}–${rupee(PRICES['long-rail'].to)}/Wp`],
  ['Long Rail', 'long-rail', 'Long Rail Pro', variantPrice('long-rail', 'long-pro')],
  ['Standing Seam', 'standing-seam', 'Seam clamp system (55 / 70 / 100 mm)', systemPrice('standing-seam')],
  ['Inclined System', 'inclined', '5°–20° tilt structure', 'On request'],
  ['FRP Walkway', 'frp-walkway', '20 mm / 25 mm panels', 'On request (per running metre)'],
]

// {tokens} for prose (landing pages, meta descriptions) so copy follows the data above.
const range = p => (p.from === p.to ? rupee(p.from) : rupee(p.from) + ' to ' + rupee(p.to))
const all = Object.values(PRICES)
const TOKENS = {
  mini: range(PRICES['mini-rail']),
  mono: range(PRICES['mono-rail']),
  long: range(PRICES['long-rail']),
  seam: range(PRICES['standing-seam']),
  mono70: rupee(PRICES['mono-rail'].variants['mono-70'].price),
  mono100: rupee(PRICES['mono-rail'].variants['mono-100'].price),
  min: rupee(Math.min(...all.map(p => p.from))),
  max: rupee(Math.max(...all.map(p => p.to))),
}
export const fillPrices = s => s.replace(/\{(\w+)\}/g, (m, k) => TOKENS[k] ?? m)
