import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import PatentBadge from '../components/PatentBadge'
import { ArrowRightIcon, DownloadIcon } from '../components/icons'
import { ACCESSORY_PARTS } from '../data/accessories'
import { waLink } from '../data/business'
import useSeo from '../hooks/useSeo'

export default function Accessories() {
  useSeo('/products/accessories')
  return (
    <main style={{ paddingTop: 110, paddingBottom: 70, background: 'var(--bg-base)' }}>
      <div className="container">
        <Breadcrumbs items={[{ name: 'Products', to: '/products' }, { name: 'Accessories' }]} />
        <div className="section-label">ACCESSORIES &amp; HARDWARE</div>
        <h1 style={{ fontSize: 'clamp(2rem, 4.8vw, 3.3rem)', lineHeight: 1.1, marginBottom: '1.2rem', maxWidth: 900 }}>
          Solar Mounting Accessories: Clamps, Rail Nuts, SS Bolts and EPDM
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 820, marginBottom: '1.6rem' }}>
          Solar mounting accessories from SunMount: solar panel mid clamps and end clamps for 30, 35 and 40 mm frames,
          L-clamps, rail nuts, T-bolts, SS 304 (A2-70) bolts, flange nuts, self-drilling screws, EPDM pads and
          aluminium rivets. Every part is made to fit SunMount{' '}
          <Link to="/products/mono-rail" className="acc-inline">Mono Rail</Link>,{' '}
          <Link to="/products/mini-rail" className="acc-inline">Mini Rail</Link>,{' '}
          <Link to="/products/long-rail" className="acc-inline">Long Rail</Link> and{' '}
          <Link to="/products/standing-seam" className="acc-inline">Standing Seam</Link> systems, and is supplied
          with the structure or separately as spares.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <a href={waLink('Hi SunMount, please share prices for solar mounting accessories.')} target="_blank" rel="noopener noreferrer" className="btn-primary">Get price on WhatsApp <ArrowRightIcon /></a>
          <a href="/catalogue.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary"><DownloadIcon /> Download Catalogue</a>
        </div>

        <nav aria-label="Parts on this page">
          <ul className="acc-toc">
            {ACCESSORY_PARTS.map(p => <li key={p.id}><a href={`#${p.id}`}>{p.name}</a></li>)}
          </ul>
        </nav>

        <div className="acc-parts">
          {ACCESSORY_PARTS.map(p => (
            <section key={p.id} id={p.id} className="acc-part">
              {p.image
                ? <img src={p.image} alt={`${p.name} for solar mounting structure`} width={200} height={200} loading="lazy" decoding="async" />
                : <div className="acc-noimg" aria-hidden="true">SM</div>}
              <div>
                <div className="acc-title">
                  <h2>{p.name}</h2>
                  {p.patented && <PatentBadge />}
                </div>
                <p>{p.desc}</p>
                <table>
                  <caption className="sr-only">{p.name} specifications</caption>
                  <tbody>
                    {p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
                    <tr><th scope="row">Pack size</th><td>{p.pack}</td></tr>
                  </tbody>
                </table>
                <a href={waLink(`Hi SunMount, please share the price for: ${p.name}.`)} target="_blank" rel="noopener noreferrer" className="acc-price">
                  Get price <ArrowRightIcon />
                </a>
              </div>
            </section>
          ))}
        </div>

        <section style={{ marginTop: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', marginBottom: '0.8rem' }}>Which accessories does a project need?</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: 820 }}>
            Each rail line needs an end clamp at both ends of the row and a mid clamp between every pair of modules,
            each with its SS 304 bolt and rail nut. Roof fixings (rivets or self-drilling screws) and EPDM are counted from the rail
            length and the fixing spacing for the site&apos;s wind zone. Send the module layout and the team works out the
            bill of quantities with the quotation: <Link to="/contact?bom=1" className="acc-inline">request a detailed BOM</Link>. See the{' '}
            <Link to="/tin-shed-solar-structure" className="acc-inline">solar structure for tin shed</Link> guide for the
            installation sequence and <Link to="/solar-structure-price" className="acc-inline">solar structure price</Link> for
            system rates.
          </p>
        </section>
      </div>

      <style>{`
        .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
        .acc-inline{color:var(--sun-orange);text-decoration:underline;text-underline-offset:3px}
        .acc-toc{list-style:none;padding:0;margin:0 0 2.5rem;display:flex;flex-wrap:wrap;gap:.5rem}
        .acc-toc a{display:inline-block;padding:.35rem .7rem;border:1px solid var(--border-subtle);font-size:.8rem;color:var(--text-secondary)}
        .acc-toc a:hover{color:var(--sun-orange);border-color:var(--border-accent)}
        .acc-parts{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,520px),1fr));gap:1.2rem}
        .acc-part{display:grid;grid-template-columns:120px minmax(0,1fr);gap:1.4rem;padding:1.5rem;border:1px solid var(--border-subtle);background:var(--bg-elevated);scroll-margin-top:100px}
        .acc-part img,.acc-noimg{width:120px;height:120px;object-fit:contain}
        .acc-noimg{display:flex;align-items:center;justify-content:center;border:1px dashed var(--border-subtle);color:var(--text-muted);font-family:'JetBrains Mono', 'JetBrains Mono Fallback', monospace;font-size:.8rem;letter-spacing:.2em}
        .acc-title{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .8rem;margin-bottom:.5rem}
        .acc-part h2{font-size:1.2rem;margin:0}
        .acc-part p{color:var(--text-secondary);line-height:1.7;font-size:.94rem;margin-bottom:.9rem}
        .acc-part table{width:100%;border-collapse:collapse;font-size:.86rem;margin-bottom:1rem}
        .acc-part th,.acc-part td{text-align:left;padding:.45rem .5rem;border-bottom:1px solid var(--border-subtle);vertical-align:top}
        .acc-part th{color:var(--text-muted);font-weight:600;width:42%}
        .acc-part td{color:var(--text-primary)}
        .acc-price{display:inline-flex;align-items:center;gap:.5rem;font-family:'JetBrains Mono', 'JetBrains Mono Fallback', monospace;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--sun-orange);border:1px solid var(--border-accent);padding:.55rem .9rem}
        .acc-price:hover{background:rgba(224,85,64,.08)}
        @media(max-width:560px){.acc-part{grid-template-columns:1fr}}
      `}</style>
    </main>
  )
}
