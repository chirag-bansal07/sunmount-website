// Business details — single source for the footer, /contact, /about, the
// structured data and the Markdown/llms outputs. These match the verified
// Google Business Profile word for word (approved Nov 2026): change them here
// only when the Google profile changes. index.html's Organization block is
// static and must be edited by hand to match.
// Plain JS (no JSX / browser APIs): also imported by the build scripts.
export const BUSINESS = {
  legalName: 'Sunmount Solutions Private Limited',
  brand: 'SunMount®',
  street: 'Bajekan Road, Near Prudence School, Surya koti',
  locality: 'Sirsa',
  region: 'Haryana',
  postalCode: '125055',
  country: 'IN',
  addressLine: 'Bajekan Road, Near Prudence School, Surya koti, Sirsa, Haryana 125055',
  lat: 29.5118888,
  lng: 75.0975505,
  plusCode: 'G36X+Q2 Bajekan',
  hoursText: 'Mon–Sat 9:00 am – 6:00 pm, Sunday closed',
  opens: '09:00',
  closes: '18:00',
  phones: [
    { display: '+91 85319 99222', tel: '+918531999222', schema: '+91-85319-99222' },
    { display: '+91 78379 99222', tel: '+917837999222', schema: '+91-78379-99222', whatsapp: true },
  ],
  whatsapp: '917837999222',
  email: 'sales@sunmount.in',
  mapsUrl: 'https://maps.app.goo.gl/RGGKSYAgrZBEf6kt6',
  reviewUrl: 'https://g.page/r/CZkiMmSpg6QdEBM/review',
  // Keyless embed centred on the verified map pin.
  mapEmbedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s29.5118888,75.0975505!6i16',
  cin: 'U35105HR2023PTC115908',
  gstin: '06ABLCS9497A1ZW',
}

// Official profiles — keep in sync with "sameAs" in index.html's Organization JSON-LD
export const PROFILES = [
  { label: 'Google Maps', href: BUSINESS.mapsUrl },
  { label: 'LinkedIn',  href: 'https://in.linkedin.com/company/sunmountsolutions' },
  { label: 'IndiaMART', href: 'https://www.indiamart.com/sunmountsolutions/' },
  { label: 'Facebook',  href: 'https://www.facebook.com/sunmountsolutions/' },
  { label: 'Instagram', href: 'https://www.instagram.com/sunmountsolutions/' },
  { label: 'EnfSolar',  href: 'https://www.enfsolar.com/sunmount' },
]

export const waLink = text =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`
