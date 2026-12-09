import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import { ArrowRightIcon } from '../components/icons'
import { PRODUCT_INDEX } from '../data/productIndex'
import { BUSINESS, waLink } from '../data/business'
import useSeo from '../hooks/useSeo'

const BADGES = [
  { src: '/badge-iso.webp', alt: 'ISO 9001 certified', w: 200, h: 200, title: 'ISO 9001', text: 'Quality management system certified to ISO 9001.' },
  { src: '/badge-msme.webp', alt: 'MSME registered', w: 180, h: 88, title: 'MSME', text: 'Registered Indian MSME manufacturer.' },
  { src: '/badge-makeindia.webp', alt: 'Make in India', w: 200, h: 91, title: 'Make in India', text: 'Designed and manufactured in Sirsa, Haryana.' },
]

const CERTS = [
  { std: 'ISO 9001:2015 (quality management)', no: 'KSRQS2505469220', by: 'KSR Certification LLP', until: '20 May 2028' },
  { std: 'ISO 45001:2018 (occupational health and safety)', no: '305025052063HS', by: 'QRO', until: '19 May 2028' },
]

const FACTS = [
  ['Legal name', BUSINESS.legalName],
  ['Brand', BUSINESS.brand],
  ['CIN', BUSINESS.cin],
  ['GSTIN', BUSINESS.gstin],
  ['Founder and Managing Director', 'Vikas Bansal'],
  ['Factory address', BUSINESS.addressLine],
  ['Working hours', BUSINESS.hoursText],
  ['Supply', 'Solar projects all over India; export enquiries welcome'],
  ['Factory capacity', '100 MWp of structures a month'],
]

export default function About() {
  useSeo('/about')
  return (
    <main style={{ paddingTop: 110, background: 'var(--bg-base)' }}>
      <div className="container ab">
        <Breadcrumbs items={[{ name: 'About' }]} />
        <div className="section-label">ABOUT SUNMOUNT · THE FACTORY</div>
        <h1>Solar Mounting Structure Manufacturer in Sirsa, Haryana</h1>
        <p className="ab-intro">
          Sunmount Solutions Private Limited is a solar mounting structure manufacturer based in Sirsa, Haryana, India.
          Under the SunMount® brand the company designs and makes aluminium solar structures for sheet roofs: Mono Rail,
          Mini Rail and Long Rail systems, Standing Seam clamps, the Inclined System and FRP walkways, together with the
          clamps and stainless steel fasteners that complete them. The structures are ISO 9001 certified,
          rated for winds up to 200 km/h, and supplied to EPC contractors, installers and distributors for solar
          projects all over India. The factory has a capacity of 100 MWp of structures a month, and export enquiries are welcome.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          <Link to="/products" className="btn-primary">See the products <ArrowRightIcon /></Link>
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">Find the factory on Google Maps</a>
        </div>

        <picture>
          <source type="image/webp" srcSet="/factory-640.webp 640w, /factory-960.webp 960w, /factory-1280.webp 1280w, /factory-1600.webp 1600w" sizes="(max-width: 1280px) 100vw, 1216px" />
          <img src="/factory.png" alt="SunMount solar mounting structure factory on Bajekan Road, Sirsa, Haryana" width="1600" height="900" loading="lazy" decoding="async" className="ab-hero" />
        </picture>

        <section>
          <h2>What the factory makes</h2>
          <p>
            Every SunMount system is built around extruded aluminium 6063-T6 profiles, SS 304 stainless steel fasteners
            and EPDM seals. The range covers the sheet roofs found on Indian factories, warehouses and commercial buildings:
          </p>
          <ul className="ab-products">
            {PRODUCT_INDEX.map(p => (
              <li key={p.slug}><Link to={`/products/${p.slug}`}><strong>{p.name}</strong><span>{p.metaDescription}</span></Link></li>
            ))}
            <li><Link to="/products/accessories"><strong>Accessories and hardware</strong><span>Mid clamps, end clamps, rail nuts, SS 304 bolts, self-drilling screws, EPDM and rivets.</span></Link></li>
          </ul>
        </section>

        <section>
          <h2>Materials and quality checks</h2>
          <ul className="ab-list">
            <li><strong>Aluminium 6063-T6</strong> for rails and clamps, supplied anodized or non-anodized.</li>
            <li><strong>SS 304 stainless steel</strong> (A2-70) bolts, nuts and washers, so fixings do not rust or seize.</li>
            <li><strong>EPDM rubber</strong> at every roof fixing to seal the sheet and separate dissimilar metals.</li>
            <li><strong>Wind design:</strong> rail and standing seam systems are rated up to 200 km/h and the Inclined System up to 170 km/h; fixing spacing is set for each site from its design wind speed.</li>
            <li><strong>Module fit:</strong> clamps suit 30, 35 and 40 mm frames from any PV module brand.</li>
          </ul>
          <p>
            More on the engineering: <Link to="/aluminium-solar-structure">aluminium solar structure</Link>,{' '}
            <Link to="/blog/solar-mounting-wind-load-india">wind load in India</Link> and the{' '}
            <Link to="/solar-mounting-structure">solar mounting structure guide</Link>.
          </p>
        </section>

        <section>
          <h2>Certifications</h2>
          <ul className="ab-badges">
            {BADGES.map(b => (
              <li key={b.title}>
                <img src={b.src} alt={b.alt} width={b.w} height={b.h} loading="lazy" decoding="async" />
                <strong>{b.title}</strong>
                <span>{b.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Certificates</h2>
          <table className="ab-facts">
            <caption className="sr-only">Management system certificates held by Sunmount Solutions Private Limited</caption>
            <thead><tr><th scope="col">Standard</th><th scope="col">Certificate no.</th><th scope="col">Issued by</th><th scope="col">Valid until</th></tr></thead>
            <tbody>
              {CERTS.map(c => <tr key={c.no}><th scope="row">{c.std}</th><td>{c.no}</td><td>{c.by}</td><td>{c.until}</td></tr>)}
            </tbody>
          </table>
          <p>Scope: solar mounting structures and solutions, and trading and installation of glass fibre reinforced polymer (FRP) products. Certificates are issued to Sunmount Solutions Private Limited, Sirsa, Haryana.</p>
        </section>

        <section className="ab-team">
          <div>
            <h2>The team</h2>
            <p>
              SunMount is led by founder and Managing Director <strong>Vikas Bansal</strong>, with a team of engineers,
              chartered engineers, architects and commerce and marketing post-graduates who together bring more than
              75 years of experience in manufacturing, services and consultancy.
            </p>
            <p>
              The team supports customers from layout to dispatch: recommending the right system for the roof, preparing
              the bill of quantities and following up after installation. Open roles are listed on the{' '}
              <Link to="/careers">careers page</Link>.
            </p>
          </div>
          <picture>
            <source srcSet="/team-expo.webp" type="image/webp" />
            <img src="/team-expo.jpg" alt="The SunMount team at a solar industry exhibition" width="1400" height="1050" loading="lazy" decoding="async" />
          </picture>
        </section>

        <section>
          <h2>Where SunMount supplies</h2>
          <p>
            Material is dispatched from Sirsa to projects across India, including Haryana, Punjab and
            Rajasthan. Export enquiries are welcome from Bangladesh, Sri Lanka, UAE / Middle East and Thailand (see <Link to="/export">export terms</Link>). For a quotation, send the roof type, system size in kW and
            the site location.
          </p>
        </section>

        <section>
          <h2>Group companies</h2>
          <p>
            Sunmount Solutions Private Limited works alongside its group companies, <strong>Sunmount Composites Private Limited</strong>{' '}
            and <strong>Sunmount Metals Pvt Ltd</strong>.
          </p>
        </section>

        <section>
          <h2>Company details</h2>
          <table className="ab-facts">
            <caption className="sr-only">Sunmount Solutions Private Limited company details</caption>
            <tbody>
              {FACTS.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
              <tr>
                <th scope="row">Phone</th>
                <td>{BUSINESS.phones.map((p, i) => <span key={p.tel}>{i > 0 && ' · '}<a href={`tel:${p.tel}`}>{p.display}</a>{p.whatsapp && ' (WhatsApp)'}</span>)}</td>
              </tr>
              <tr><th scope="row">Email</th><td><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></td></tr>
            </tbody>
          </table>
        </section>
      </div>

      <section style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', marginTop: '3.5rem' }}>
        <div className="container" style={{ paddingBlock: '3.5rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: '0.5rem' }}>Visit or talk to the factory</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{BUSINESS.addressLine} · {BUSINESS.hoursText}</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={waLink('Hi SunMount, I would like a quote for solar mounting structures.')} target="_blank" rel="noopener noreferrer" className="btn-primary">WhatsApp us <ArrowRightIcon /></a>
            <Link to="/contact" className="btn-secondary">Contact page</Link>
          </div>
        </div>
      </section>

      <style>{`
        .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
        .ab h1{font-size:clamp(2rem,4.8vw,3.3rem);line-height:1.1;margin-bottom:1.2rem;max-width:900px}
        .ab-intro{font-size:1.08rem;line-height:1.8;color:var(--text-primary);max-width:860px;margin-bottom:1.6rem}
        .ab-hero{width:100%;height:auto;display:block;border:1px solid var(--border-subtle)}
        .ab section{margin-top:3rem}
        .ab section h2{font-size:clamp(1.4rem,3vw,1.9rem);margin-bottom:.9rem}
        .ab section p{color:var(--text-secondary);line-height:1.85;margin-bottom:1rem;font-size:1.02rem;max-width:860px}
        .ab section p a{color:var(--sun-orange);text-decoration:underline;text-underline-offset:3px}
        .ab-list{display:grid;gap:.6rem;padding-left:1.2rem;color:var(--text-secondary);line-height:1.75;margin-bottom:1rem;max-width:860px}
        .ab-list strong{color:var(--text-primary)}
        .ab-products{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1rem}
        .ab-products a{display:grid;gap:.4rem;height:100%;padding:1.1rem 1.2rem;border:1px solid var(--border-subtle);background:var(--bg-elevated);transition:border-color .3s}
        .ab-products a:hover{border-color:var(--border-accent)}
        .ab-products strong{color:var(--text-primary)} .ab-products span{color:var(--text-muted);font-size:.86rem;line-height:1.6}
        .ab-badges{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1rem}
        .ab-badges li{display:grid;gap:.5rem;justify-items:start;padding:1.2rem;border:1px solid var(--border-subtle);background:var(--bg-elevated)}
        .ab-badges img{height:72px;width:auto;object-fit:contain}
        .ab-badges strong{color:var(--text-primary)} .ab-badges span{color:var(--text-muted);font-size:.88rem;line-height:1.6}
        .ab-team{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:2.5rem;align-items:center}
        .ab-team img{width:100%;height:auto;display:block;border:1px solid var(--border-subtle)}
        .ab-facts{width:100%;max-width:860px;border-collapse:collapse;font-size:.95rem}
        .ab-facts th,.ab-facts td{text-align:left;padding:.7rem .8rem;border-bottom:1px solid var(--border-subtle);vertical-align:top}
        .ab-facts th{color:var(--text-muted);font-weight:600;width:38%}
        .ab-facts thead th{width:auto;font-size:.78rem;text-transform:uppercase;letter-spacing:.06em}
        .ab-facts td{color:var(--text-primary)} .ab-facts a{color:var(--text-primary);text-decoration:underline;text-decoration-color:var(--border-accent);text-underline-offset:3px}
        @media(max-width:900px){.ab-team{grid-template-columns:1fr}}
      `}</style>
    </main>
  )
}
