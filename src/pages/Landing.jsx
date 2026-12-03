import { Link, useLocation } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import FaqList from '../components/FaqList'
import PriceTable from '../components/PriceTable'
import { ArrowRightIcon } from '../components/icons'
import { landingByPath } from '../data/landings'
import { PRODUCT_INDEX } from '../data/productIndex'
import { PRODUCT_IMAGES } from '../data/productImages'
import { fromPrice } from '../data/prices'
import { formatDate } from '../data/postIndex'
import { BUSINESS, waLink } from '../data/business'
import useSeo from '../hooks/useSeo'
import NotFound from './NotFound'

// Cards linking to the product pages, with the system's main image.
function Systems({ slugs }) {
  return (
    <ul className="ld-systems">
      {slugs.map(slug => {
        const p = PRODUCT_INDEX.find(x => x.slug === slug)
        const image = PRODUCT_IMAGES[slug]?.[0]
        const price = fromPrice(slug)
        return (
          <li key={slug}>
            <Link to={`/products/${slug}`}>
              {image && <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 600px) 90vw, 300px" alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />}
              <strong>{p.h1}</strong>
              {price && <span className="ld-price">{price}</span>}
              <span>{p.metaDescription}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function Section({ s, updated }) {
  return (
    <section className="ld-section">
      <h2>{s.h2}</h2>
      {s.p?.map(t => <p key={t.slice(0, 40)}>{t}</p>)}
      {s.list && <ul className="ld-list">{s.list.map(t => <li key={t}>{t}</li>)}</ul>}
      {s.table && (
        <div className="ld-table">
          <table>
            <thead><tr>{s.table.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{s.table.rows.map(r => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {s.prices && <PriceTable updated={s.showUpdated ? updated : null} />}
      {s.systems && <Systems slugs={s.systems} />}
      {s.links && (
        <ul className="ld-links">
          {s.links.map(l => <li key={l.to}><Link to={l.to}>{l.label} <ArrowRightIcon /></Link></li>)}
        </ul>
      )}
    </section>
  )
}

export default function Landing() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '')
  const page = landingByPath(path)
  useSeo(page ? path : '/404')
  if (!page) return <NotFound />
  const wa = waLink(`Hi SunMount, please share the price for: ${page.h1}.`)

  return (
    <main style={{ paddingTop: 110, background: 'var(--bg-base)' }}>
      <article className="container ld">
        <Breadcrumbs items={[{ name: page.linkText }]} />
        <div className="section-label">{page.label}</div>
        <h1>{page.h1}</h1>
        <p className="ld-intro">{page.intro}</p>
        <div className="ld-cta">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary">Get price on WhatsApp <ArrowRightIcon /></a>
          <Link to="/contact" className="btn-secondary">Get today&apos;s price by email</Link>
        </div>
        <p className="ld-meta">
          By the SunMount engineering team · Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
        </p>

        {page.sections.map(s => <Section key={s.h2} s={s} updated={page.updated} />)}

        <section className="ld-section">
          <h2>Frequently asked questions</h2>
          <FaqList items={page.faq} openFirst />
        </section>
      </article>

      <section style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', marginTop: '3.5rem' }}>
        <div className="container" style={{ paddingBlock: '3.5rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: '0.5rem' }}>Get today&apos;s price for your roof</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 640 }}>
              Send your roof type, system size in kW and site location. Call{' '}
              <a href={`tel:${BUSINESS.phones[0].tel}`} style={{ color: 'var(--sun-orange)', textDecoration: 'underline', textUnderlineOffset: 3 }}>{BUSINESS.phones[0].display}</a>{' '}
              ({BUSINESS.hoursText}) or message us on WhatsApp.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary">WhatsApp us <ArrowRightIcon /></a>
            <Link to="/contact" className="btn-secondary">Enquiry form</Link>
          </div>
        </div>
      </section>

      <style>{`
        .ld{max-width:960px}
        .ld h1{font-size:clamp(2rem,4.8vw,3.3rem);line-height:1.1;margin-bottom:1.2rem}
        .ld-intro{font-size:1.08rem;line-height:1.8;color:var(--text-primary);margin-bottom:1.6rem}
        .ld-cta{display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:1.2rem}
        .ld-meta{font-family:'JetBrains Mono', 'JetBrains Mono Fallback', monospace;font-size:.7rem;letter-spacing:.08em;color:var(--text-muted);text-transform:uppercase}
        .ld-section{margin-top:2.8rem}
        .ld-section h2{font-size:clamp(1.4rem,3vw,1.9rem);margin-bottom:.9rem}
        .ld-section>p{color:var(--text-secondary);line-height:1.85;margin-bottom:1rem;font-size:1.02rem}
        .ld-list{display:grid;gap:.55rem;padding-left:1.2rem;color:var(--text-secondary);line-height:1.75;margin-bottom:1rem}
        .ld-table{overflow-x:auto;margin:.5rem 0 1rem}
        .ld-table table{width:100%;border-collapse:collapse;font-size:.92rem;min-width:560px}
        .ld-table th,.ld-table td{text-align:left;padding:.7rem .8rem;border-bottom:1px solid var(--border-subtle);vertical-align:top}
        .ld-table thead th{font-family:'JetBrains Mono', 'JetBrains Mono Fallback', monospace;font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:var(--sun-orange)}
        .ld-table tbody th{color:var(--text-primary);font-weight:600}
        .ld-table td{color:var(--text-secondary)}
        .ld-systems{list-style:none;padding:0;margin:1.2rem 0 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:1rem}
        .ld-systems a{display:grid;gap:.4rem;height:100%;align-content:start;padding:0 0 1rem;border:1px solid var(--border-subtle);background:var(--bg-elevated);transition:border-color .3s}
        .ld-systems a:hover{border-color:var(--border-accent)}
        .ld-systems img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;background:#0D1222;display:block;border-bottom:1px solid var(--border-subtle)}
        .ld-systems strong{color:var(--text-primary);padding:.6rem 1rem 0}
        .ld-systems span{color:var(--text-muted);font-size:.84rem;line-height:1.55;padding:0 1rem}
        .ld-systems .ld-price{color:var(--sun-orange);font-weight:700;font-size:.9rem}
        .ld-links{list-style:none;padding:0;margin:1rem 0 0;display:grid;gap:.55rem}
        .ld-links a{display:inline-flex;align-items:center;gap:.5rem;color:var(--sun-orange);text-decoration:underline;text-underline-offset:3px}
      `}</style>
    </main>
  )
}
