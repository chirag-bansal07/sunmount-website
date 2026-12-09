// Country / currency state and the ₹ → local currency conversion of page text.
// Pages are prerendered and hydrated in ₹ (what search engines index); once the
// visitor picks another country, PriceConverter rewrites every ₹ amount in the
// page text. Amounts quoted per watt are shown per kWp so they stay readable.
import { useSyncExternalStore } from 'react'
import { COUNTRIES, EXPORT_MARKUP, FALLBACK_RATES, RATES_URL } from '../data/currencies.js'

const KEY = 'sunmount-country'
const RATES_KEY = 'sunmount-rates'
const DAY = 24 * 3600 * 1000

let state = { country: 'IN', rates: FALLBACK_RATES }
const listeners = new Set()
const emit = () => listeners.forEach(l => l())
const subscribe = l => { listeners.add(l); return () => listeners.delete(l) }

export const countryByCode = code => COUNTRIES.find(c => c.code === code) || COUNTRIES[0]
export const useCountry = () => useSyncExternalStore(subscribe, () => state.country, () => 'IN')
export const useRates = () => useSyncExternalStore(subscribe, () => state.rates, () => FALLBACK_RATES)

export function setCountry(code) {
  state = { ...state, country: countryByCode(code).code }
  try { localStorage.setItem(KEY, state.country) } catch { /* private mode */ }
  emit()
}

// Client-only: restore the saved country and refresh exchange rates (cached 12 h).
export async function initCurrency() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) state = { ...state, country: countryByCode(saved).code }
    const cached = JSON.parse(localStorage.getItem(RATES_KEY) || 'null')
    if (cached?.rates) state = { ...state, rates: { ...FALLBACK_RATES, ...cached.rates } }
    emit()
    if (cached && Date.now() - cached.t < DAY / 2) return
    const res = await fetch(RATES_URL)
    const data = await res.json()
    if (data?.rates?.USD) {
      localStorage.setItem(RATES_KEY, JSON.stringify({ t: Date.now(), rates: data.rates }))
      state = { ...state, rates: { ...FALLBACK_RATES, ...data.rates } }
      emit()
    }
  } catch { /* keep fallback rates */ }
}

const fmt = (cur, v) => {
  const digits = cur === 'INR' ? 2 : v >= 100 ? 0 : 2
  return new Intl.NumberFormat('en', { style: 'currency', currency: cur, minimumFractionDigits: digits === 0 ? 0 : 2, maximumFractionDigits: digits }).format(v)
}

// Convert one ₹ amount to the selected country's currency (₹ → export price).
export const convertAmount = (inr, country, rates) => {
  const c = countryByCode(country)
  return c.cur === 'INR' ? inr : inr * EXPORT_MARKUP * (rates[c.cur] ?? FALLBACK_RATES[c.cur])
}

const NUM = '₹\\s?([\\d,]+(?:\\.\\d+)?)'
const NUM_NC = '₹\\s?[\\d,]+(?:\\.\\d+)?'
const RE = new RegExp(`${NUM}((?:\\s*(?:–|-|to)\\s*${NUM_NC})*)(\\s*(?:\\/|per\\s)\\s*Wp)?`, 'g')
const RE_HEAD = /₹(\s*per\s*Wp)/g
const toNum = s => parseFloat(s.replace(/,/g, ''))

// Rewrites the ₹ amounts in one piece of text.
export function convertText(text, country, rates) {
  const cur = countryByCode(country).cur
  if (cur === 'INR' || !text.includes('₹')) return text
  const conv = (inr, perWp) => fmt(cur, convertAmount(perWp ? inr * 1000 : inr, country, rates))
  return text
    .replace(RE, (m, first, rest, unit) => {
      const perWp = !!unit
      const out = conv(toNum(first), perWp) + rest.replace(new RegExp(NUM, 'g'), (_, n) => conv(toNum(n), perWp))
      return out + (perWp ? unit.replace(/Wp/, 'kWp') : '')
    })
    .replace(RE_HEAD, (_, u) => `${cur}${u.replace('Wp', 'kWp')}`)
}
