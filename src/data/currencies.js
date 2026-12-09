// Countries offered in the country selector, with the currency used for prices.
// Prices are stored in ₹ (src/data/prices.js). India sees the ₹ price; every other
// country sees the ₹ price x EXPORT_MARKUP, converted at the current rate.
// FALLBACK_RATES (per 1 ₹) is used until live rates load and when they cannot be
// fetched. Refresh it from time to time; live rates come from open.er-api.com.
export const EXPORT_MARKUP = 1.5
export const RATES_URL = 'https://open.er-api.com/v6/latest/INR'
export const FALLBACK_RATES_DATE = '2026-12'

export const COUNTRIES = [
  { code: 'IN', name: 'India', cur: 'INR' },
  { code: 'BD', name: 'Bangladesh', cur: 'BDT' },
  { code: 'LK', name: 'Sri Lanka', cur: 'LKR' },
  { code: 'NP', name: 'Nepal', cur: 'NPR' },
  { code: 'AE', name: 'United Arab Emirates', cur: 'AED' },
  { code: 'SA', name: 'Saudi Arabia', cur: 'SAR' },
  { code: 'QA', name: 'Qatar', cur: 'QAR' },
  { code: 'OM', name: 'Oman', cur: 'OMR' },
  { code: 'KW', name: 'Kuwait', cur: 'KWD' },
  { code: 'BH', name: 'Bahrain', cur: 'BHD' },
  { code: 'TH', name: 'Thailand', cur: 'THB' },
  { code: 'MY', name: 'Malaysia', cur: 'MYR' },
  { code: 'SG', name: 'Singapore', cur: 'SGD' },
  { code: 'ID', name: 'Indonesia', cur: 'IDR' },
  { code: 'VN', name: 'Vietnam', cur: 'VND' },
  { code: 'PH', name: 'Philippines', cur: 'PHP' },
  { code: 'CN', name: 'China', cur: 'CNY' },
  { code: 'JP', name: 'Japan', cur: 'JPY' },
  { code: 'KR', name: 'South Korea', cur: 'KRW' },
  { code: 'AU', name: 'Australia', cur: 'AUD' },
  { code: 'NZ', name: 'New Zealand', cur: 'NZD' },
  { code: 'US', name: 'United States', cur: 'USD' },
  { code: 'CA', name: 'Canada', cur: 'CAD' },
  { code: 'MX', name: 'Mexico', cur: 'MXN' },
  { code: 'BR', name: 'Brazil', cur: 'BRL' },
  { code: 'GB', name: 'United Kingdom', cur: 'GBP' },
  { code: 'EU', name: 'Europe (euro area)', cur: 'EUR' },
  { code: 'CH', name: 'Switzerland', cur: 'CHF' },
  { code: 'TR', name: 'Turkey', cur: 'TRY' },
  { code: 'EG', name: 'Egypt', cur: 'EGP' },
  { code: 'ZA', name: 'South Africa', cur: 'ZAR' },
  { code: 'KE', name: 'Kenya', cur: 'KES' },
  { code: 'NG', name: 'Nigeria', cur: 'NGN' },
  { code: 'XX', name: 'Other countries (US dollar)', cur: 'USD' },
]

// Units of currency per 1 ₹ (approximate).
export const FALLBACK_RATES = {
  INR: 1, USD: 0.0115, EUR: 0.0099, GBP: 0.0086, AED: 0.0422, SAR: 0.0431, QAR: 0.0419,
  OMR: 0.00443, KWD: 0.00353, BHD: 0.00433, BDT: 1.4, LKR: 3.5, NPR: 1.6, THB: 0.38,
  MYR: 0.049, SGD: 0.015, IDR: 187, VND: 300, PHP: 0.66, AUD: 0.0175, NZD: 0.0192,
  CAD: 0.0159, JPY: 1.7, KRW: 16, CNY: 0.083, ZAR: 0.205, KES: 1.48, NGN: 17.5,
  EGP: 0.57, TRY: 0.45, BRL: 0.063, MXN: 0.215, CHF: 0.0093,
}
