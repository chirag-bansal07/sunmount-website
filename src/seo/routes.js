// Single source of truth for per-route SEO metadata.
// Read by the useSeo hook in the browser AND by scripts/prerender.mjs at build
// time, so the prerendered HTML and client-side navigation always agree.
// Keep this file plain JS (no JSX / browser APIs) — it runs in Node too.
import { PRODUCT_INDEX as PRODUCTS } from '../data/productIndex.js'
import { POST_INDEX } from '../data/postIndex.js'
import { FAQ } from '../data/faq.js'
import { OPENINGS } from '../data/jobs.js'
import { BUSINESS, PROFILES } from '../data/business.js'
import { LANDING_INDEX } from '../data/landingIndex.js'
import { OG_IMAGES } from '../data/productImages.js'

export const SITE_URL = 'https://www.sunmount.in'
export const SITE_NAME = 'Sunmount Solutions'
export const DEFAULT_OG_IMAGE = '/og-default.jpg'

const crumbs = (...items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: SITE_URL + c.path,
  })),
})

// The Sirsa factory as a physical business — complements the site-wide
// Organization in index.html (same entity, linked by @id). Every value comes
// from src/data/business.js, which mirrors the verified Google profile.
const LOCAL_BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': SITE_URL + '/#factory',
  name: BUSINESS.legalName,
  url: SITE_URL + '/',
  image: SITE_URL + '/images/sunmount-factory-sirsa.webp',
  telephone: BUSINESS.phones.map(p => p.schema),
  email: BUSINESS.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.locality,
    addressRegion: BUSINESS.region,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.lat, longitude: BUSINESS.lng },
  hasMap: BUSINESS.mapsUrl,
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: BUSINESS.opens,
    closes: BUSINESS.closes,
  }],
  sameAs: PROFILES.filter(p => p.label !== 'EnfSolar').map(p => p.href),
  parentOrganization: { '@id': SITE_URL + '/#organization' },
}

const ORG_REF = { '@id': SITE_URL + '/#organization' }

const FACTORY_ADDRESS = LOCAL_BUSINESS.address

const postRoutes = POST_INDEX.map(p => ({
  path: `/blog/${p.slug}`,
  // Keep titles within ~60 characters: long headlines go without the brand suffix
  title: p.title.length > 50 ? p.title : `${p.title} | SunMount`,
  description: p.description,
  changefreq: 'yearly',
  priority: '0.6',
  lastmod: p.updated || p.date,
  ogImage: p.image,
  jsonLd: [
    crumbs({ name: 'Guides', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      dateModified: p.updated || p.date,
      image: SITE_URL + (p.image || DEFAULT_OG_IMAGE),
      mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
      author: { '@type': 'Organization', name: 'SunMount engineering team', url: SITE_URL + '/' },
      publisher: ORG_REF,
      inLanguage: 'en-IN',
    },
  ],
}))

// Every job opening on /careers as a JobPosting (Google for Jobs).
const jobPostings = OPENINGS.map(j => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: j.title,
  description: `<p>${j.description}</p><p><strong>Responsibilities</strong></p><ul>${j.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul><p><strong>Requirements</strong></p><ul>${j.requirements.map(r => `<li>${r}</li>`).join('')}</ul>`,
  datePosted: j.datePosted,
  employmentType: j.employmentType,
  directApply: true,
  hiringOrganization: { '@type': 'Organization', name: 'Sunmount Solutions Private Limited', sameAs: SITE_URL + '/', logo: SITE_URL + '/logo.png' },
  jobLocation: { '@type': 'Place', address: FACTORY_ADDRESS },
  educationRequirements: j.education,
}))

const productRoutes = PRODUCTS.map(p => ({
  path: `/products/${p.slug}`,
  title: p.title || `${p.h1} | SunMount`,
  description: p.metaDescription,
  changefreq: 'monthly',
  priority: '0.8',
  ogImage: OG_IMAGES[`/products/${p.slug}`],
  jsonLd: [crumbs({ name: 'Products', path: '/products' }, { name: p.name, path: `/products/${p.slug}` })],
}))

// Keyword landing pages (bodies in src/data/landings.js). FAQPage and offer
// markup for these is added at build time by scripts/prerender.mjs.
const landingRoutes = LANDING_INDEX.map(l => ({
  path: l.path,
  title: l.title,
  description: l.description,
  changefreq: 'monthly',
  priority: '0.9',
  lastmod: l.updated,
  ogImage: OG_IMAGES[l.path],
  jsonLd: [
    crumbs({ name: l.linkText, path: l.path }),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: l.h1,
      description: l.description,
      dateModified: l.updated,
      image: SITE_URL + (OG_IMAGES[l.path] || DEFAULT_OG_IMAGE),
      mainEntityOfPage: SITE_URL + l.path,
      author: { '@type': 'Organization', name: 'SunMount engineering team', url: SITE_URL + '/about' },
      publisher: ORG_REF,
      inLanguage: 'en-IN',
    },
  ],
}))

export const ROUTES = [
  {
    path: '/',
    title: 'SunMount® | Aluminium Solar Mounting Structure Manufacturer',
    description: 'Aluminium solar mounting structure manufacturer in Sirsa, Haryana. ISO 9001 & TÜV SÜD certified Mono, Mini & Long Rail and Standing Seam, rated to 200 km/h.',
    changefreq: 'monthly',
    priority: '1.0',
    jsonLd: [LOCAL_BUSINESS],
  },
  {
    path: '/products',
    title: 'Aluminium Solar Mounting Structures – Mono, Mini & Long Rail | SunMount',
    description: 'Aluminium solar mounting structures in 6063-T6: Mono, Mini, Short & Long Rail, Standing Seam clamps, Inclined and FRP Walkway. ISO 9001 & TÜV SÜD certified.',
    changefreq: 'monthly',
    priority: '0.9',
    jsonLd: [
      crumbs({ name: 'Products', path: '/products' }),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'SunMount aluminium solar mounting structures',
        itemListElement: PRODUCTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.h1,
          url: `${SITE_URL}/products/${p.slug}`,
        })),
      },
    ],
  },
  ...productRoutes,
  {
    path: '/products/accessories',
    title: 'Solar Mounting Accessories – Clamps, Rail Nuts, SS Bolts, EPDM | SunMount',
    description: 'Solar mounting accessories: solar panel mid clamps and end clamps (30/35/40 mm), L-clamp, rail nut M8, T-bolt, SS 304 A2-70 bolts, SDS screws, EPDM pads, rivets.',
    changefreq: 'monthly',
    priority: '0.8',
    jsonLd: [crumbs({ name: 'Products', path: '/products' }, { name: 'Accessories', path: '/products/accessories' })],
  },
  ...landingRoutes,
  {
    path: '/about',
    title: 'Solar Mounting Structure Manufacturer in Sirsa, Haryana | About SunMount',
    description: 'Sunmount Solutions Private Limited: solar mounting structure manufacturer in Sirsa, Haryana. ISO 9001 & TÜV SÜD certified aluminium structures, supplied across India.',
    changefreq: 'monthly',
    priority: '0.8',
    jsonLd: [
      crumbs({ name: 'About', path: '/about' }),
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Sunmount Solutions Private Limited',
        url: SITE_URL + '/about',
        about: ORG_REF,
        mainEntity: { '@id': SITE_URL + '/#factory' },
      },
      LOCAL_BUSINESS,
    ],
  },
  {
    path: '/blog',
    title: 'Solar Mounting Structure Guides | SunMount',
    description: 'Guides for EPC contractors and building owners: aluminium vs GI, metal and standing seam roofs, and designing solar structures for Indian wind loads.',
    changefreq: 'weekly',
    priority: '0.7',
    jsonLd: [
      crumbs({ name: 'Guides', path: '/blog' }),
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'SunMount Solar Mounting Guides',
        url: SITE_URL + '/blog',
        publisher: ORG_REF,
        blogPost: POST_INDEX.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })),
      },
    ],
  },
  ...postRoutes,
  {
    path: '/faq',
    title: 'Solar Mounting Structure FAQ | SunMount',
    description: 'Answers on SunMount solar mounting systems: roof compatibility, wind ratings, materials, panel fit, certifications and how to get a quote.',
    changefreq: 'monthly',
    priority: '0.7',
    jsonLd: [
      crumbs({ name: 'FAQ', path: '/faq' }),
      // No Google rich result since May 2026, but still read by Bing and AI assistants.
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.flatMap(g => g.items).map(it => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a },
        })),
      },
    ],
  },
  {
    path: '/contact',
    title: 'Contact SunMount | Request a Solar Mounting Quote',
    description: 'Request a solar mounting structure quote. Factory on Bajekan Road, Sirsa, Haryana, open Mon–Sat 9 am–6 pm. Call +91 85319 99222 or WhatsApp +91 78379 99222.',
    changefreq: 'yearly',
    priority: '0.7',
    jsonLd: [
      crumbs({ name: 'Contact', path: '/contact' }),
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact SunMount',
        url: SITE_URL + '/contact',
        about: { '@id': SITE_URL + '/#factory' },
      },
      LOCAL_BUSINESS,
    ],
  },
  {
    path: '/careers',
    title: 'Careers at Sunmount Solutions | Join Our Team',
    description: 'Careers at Sunmount Solutions, a solar mounting structure manufacturer in Sirsa, Haryana. See current openings and apply online.',
    changefreq: 'monthly',
    priority: '0.6',
    jsonLd: [crumbs({ name: 'Careers', path: '/careers' }), ...jobPostings],
  },
]

// Rendered for unknown URLs (served as 404.html with a real 404 status).
export const NOT_FOUND = {
  path: '/404',
  title: 'Page not found | SunMount',
  description: 'The page you were looking for does not exist. Browse SunMount solar mounting systems or contact our team.',
  noindex: true,
}

export function getRouteMeta(path) {
  return ROUTES.find(r => r.path === path) || NOT_FOUND
}
