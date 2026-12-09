import { Link } from 'react-router-dom'
import { PRICE_ROWS, PRICE_NOTE } from '../data/prices'
import { formatDate } from '../data/postIndex'
import { useCountry, countryByCode } from '../lib/currency'

/**
 * Indicative ₹/Wp price list, rendered from src/data/prices.js so every page
 * (and the Product structured data) shows the same figures.
 * `slug` limits the table to one system; `updated` adds the "last updated" line.
 */
export default function PriceTable({ slug, updated }) {
  const cur = countryByCode(useCountry()).cur
  const rows = slug ? PRICE_ROWS.filter(r => r[1] === slug) : PRICE_ROWS
  return (
    <div className="price-table">
      <div className="price-scroll">
        <table>
          <caption className="sr-only">Indicative solar structure prices per watt-peak</caption>
          <thead>
            <tr>{!slug && <th scope="col">System</th>}<th scope="col">Model</th><th scope="col">Price (₹ per Wp)</th></tr>
          </thead>
          <tbody>
            {rows.map(([system, s, listing, price]) => (
              <tr key={listing}>
                {!slug && <th scope="row"><Link to={`/products/${s}`}>{system}</Link></th>}
                {slug ? <th scope="row">{listing}</th> : <td>{listing}</td>}
                <td className="price-val">{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="price-note">
        {updated && <><strong>Last updated <time dateTime={updated}>{formatDate(updated)}</time>.</strong>{' '}</>}
        {PRICE_NOTE}
        {cur !== 'INR' && <> Amounts are shown in {cur} per kWp as indicative export prices, ex-warehouse Sirsa, converted from the Indian rate at the current exchange rate.</>}
      </p>
      <style>{`
        .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
        .price-scroll{overflow-x:auto}
        .price-table table{width:100%;border-collapse:collapse;font-size:.94rem;min-width:420px}
        .price-table th,.price-table td{text-align:left;padding:.7rem .8rem;border-bottom:1px solid var(--border-subtle);vertical-align:top}
        .price-table thead th{font-family:'JetBrains Mono', 'JetBrains Mono Fallback', monospace;font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:var(--sun-orange)}
        .price-table tbody th{color:var(--text-primary);font-weight:600}
        .price-table tbody th a{color:var(--text-primary);text-decoration:underline;text-decoration-color:var(--border-accent);text-underline-offset:3px}
        .price-table td{color:var(--text-secondary)}
        .price-table .price-val{color:var(--text-primary);font-weight:700;white-space:nowrap}
        .price-note{margin-top:.8rem;color:var(--text-muted);font-size:.86rem;line-height:1.65}
        .price-note strong{color:var(--text-secondary)}
      `}</style>
    </div>
  )
}
