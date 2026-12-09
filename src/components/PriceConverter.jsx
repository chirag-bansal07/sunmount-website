import { useEffect } from 'react'
import { useCountry, useRates, initCurrency, convertText } from '../lib/currency'

// Renders nothing. After hydration it restores the saved country and, for any
// country other than India, rewrites ₹ amounts in the page text. Original text
// is remembered per text node, so switching back (or re-renders by React) work.
export default function PriceConverter() {
  const country = useCountry()
  const rates = useRates()

  useEffect(() => { initCurrency() }, [])

  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return
    const seen = new Map() // text node -> { orig, out }
    let raf = 0
    let busy = false

    const apply = () => {
      busy = true
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      let n
      while ((n = walker.nextNode())) {
        const rec = seen.get(n)
        if (rec && n.data === rec.out) { // ours: re-convert (country / rates may have changed)
          const out = convertText(rec.orig, country, rates)
          if (out !== n.data) { n.data = out; rec.out = out }
        } else if (n.data.includes('₹')) { // new text, or React rewrote it
          const out = convertText(n.data, country, rates)
          seen.set(n, { orig: n.data, out })
          if (out !== n.data) n.data = out
        }
      }
      for (const [node, rec] of seen) {
        if (!node.isConnected) seen.delete(node)
        else if (country === 'IN' && node.data === rec.out) { node.data = rec.orig; seen.delete(node) }
      }
      busy = false
    }
    const schedule = () => { if (!busy) { cancelAnimationFrame(raf); raf = requestAnimationFrame(apply) } }

    apply()
    const mo = new MutationObserver(schedule)
    mo.observe(root, { childList: true, subtree: true, characterData: true })
    return () => { mo.disconnect(); cancelAnimationFrame(raf); for (const [node, rec] of seen) if (node.isConnected && node.data === rec.out) node.data = rec.orig }
  }, [country, rates])

  return null
}
