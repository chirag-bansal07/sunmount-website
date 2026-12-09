import { COUNTRIES } from '../data/currencies'
import { useCountry, setCountry } from '../lib/currency'

// Country picker: sets the currency prices are shown in (India: ₹).
export default function CountrySelect({ id = 'country-select', fullWidth = false }) {
  const country = useCountry()
  return (
    <label htmlFor={id} className="country-select" style={fullWidth ? { width: '100%' } : undefined}>
      <span className="sr-only">Country and currency for prices</span>
      <select id={id} value={country} onChange={e => setCountry(e.target.value)} aria-label="Country and currency for prices">
        {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.name} · {c.cur}</option>)}
      </select>
      <style>{`
        .country-select{display:inline-flex;flex-shrink:0}
        .country-select select{font:600 .74rem 'Montserrat','Montserrat Fallback',sans-serif;letter-spacing:.04em;color:var(--text-primary);background:rgba(255,255,255,.06);border:1px solid var(--border-subtle);border-radius:8px;padding:.45rem .6rem;max-width:190px;width:100%;cursor:pointer}
        .country-select select option{color:#111;background:#fff}
        .country-select select:focus-visible{outline:2px solid var(--sun-orange);outline-offset:2px}
        .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
      `}</style>
    </label>
  )
}
