import { useCallback, useEffect, useRef, useState } from 'react'
import PatentBadge from './PatentBadge'

const MONO = "'JetBrains Mono', 'JetBrains Mono Fallback', monospace"
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Arrow({ dir }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === 'prev' ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  )
}

/**
 * Image slider for a product page. Every slide is a real <img> in the server HTML
 * (crawlable, no layout shift); the track is a CSS scroll-snap strip, so swipe and
 * trackpad scrolling work natively and the buttons/thumbnails only call scrollTo.
 * `focusVariant` scrolls to that variant's first image when the 3D picker changes.
 */
export default function ProductGallery({ images, label, focusVariant }) {
  const trackRef = useRef(null)
  const thumbsRef = useRef(null)
  const [index, setIndex] = useState(0)
  const count = images.length

  const go = useCallback((i, smooth = true) => {
    const track = trackRef.current
    const slide = track?.children[i]
    if (!slide) return
    track.scrollTo({ left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2, behavior: smooth && !reduceMotion() ? 'smooth' : 'auto' })
  }, [])

  // Active slide = the one nearest the centre of the track.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const mid = track.scrollLeft + track.clientWidth / 2
        let best = 0, dist = Infinity
        for (let i = 0; i < track.children.length; i++) {
          const s = track.children[i]
          const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid)
          if (d < dist) { dist = d; best = i }
        }
        setIndex(best)
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => { track.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  // Keep the active thumbnail in view inside its own strip (never scrolls the page).
  useEffect(() => {
    const strip = thumbsRef.current
    const t = strip?.children[index]
    if (!t) return
    const left = t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2
    strip.scrollTo({ left, behavior: reduceMotion() ? 'auto' : 'smooth' })
  }, [index])

  // Follow the variant picked in the 3D viewer (skip the first render).
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    const i = images.findIndex(im => im.variant === focusVariant)
    if (i >= 0) go(i)
  }, [focusVariant, images, go])

  const onKey = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(index + 1, count - 1)) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(index - 1, 0)) }
  }

  if (!count) return null

  return (
    <div className="pg">
      <div className="pg-head">
        <span className="pg-title">Product images</span>
        <span className="pg-count" aria-live="polite">
          <b>{String(index + 1).padStart(2, '0')}</b> / {String(count).padStart(2, '0')}
        </span>
      </div>

      <div className="pg-stage">
        <ul ref={trackRef} className="pg-track" tabIndex={0} onKeyDown={onKey}
          role="region" aria-roledescription="carousel" aria-label={label}>
          {images.map((im, i) => (
            <li key={im.src} className="pg-slide" data-active={i === index || undefined}
              aria-roledescription="slide" aria-label={`${i + 1} of ${count}: ${im.caption}`}
              onClick={() => i !== index && go(i)}>
              <figure>
                <img src={im.src} srcSet={im.srcSet} sizes="(max-width: 900px) 86vw, 680px"
                  alt={im.alt} width={im.width} height={im.height} loading="lazy" decoding="async" draggable="false" />
                {im.patented && <PatentBadge solid className="pg-patent" />}
                <figcaption>{im.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {count > 1 && (
          <>
            <button type="button" className="pg-nav pg-prev" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous image"><Arrow dir="prev" /></button>
            <button type="button" className="pg-nav pg-next" onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Next image"><Arrow dir="next" /></button>
          </>
        )}
      </div>

      {count > 1 && (
        <div ref={thumbsRef} className="pg-thumbs" role="group" aria-label="Choose an image">
          {images.map((im, i) => (
            <button key={im.src} type="button" aria-pressed={i === index} aria-label={im.caption} onClick={() => go(i)}>
              <img src={im.thumb} alt="" width={160} height={120} loading="lazy" decoding="async" draggable="false" />
            </button>
          ))}
        </div>
      )}

      <style>{`
        .pg{--slide:min(680px,86vw);margin-top:1.5rem}
        .pg-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.9rem}
        .pg-title{font-family:${MONO};font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;color:var(--sun-orange)}
        .pg-count{font-family:${MONO};font-size:.72rem;letter-spacing:.08em;color:var(--text-muted)}
        .pg-count b{color:var(--text-primary);font-weight:600}
        .pg-stage{position:relative}
        .pg-track{list-style:none;margin:0;display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;
          padding:0 calc(50% - var(--slide) / 2);scrollbar-width:none;position:relative;outline:none}
        .pg-track::-webkit-scrollbar{display:none}
        .pg-track:focus-visible{box-shadow:0 0 0 2px var(--sun-orange)}
        .pg-slide{flex:0 0 var(--slide);scroll-snap-align:center;cursor:pointer;opacity:.38;transform:scale(.94);transition:opacity .45s,transform .45s cubic-bezier(.16,1,.3,1)}
        .pg-slide[data-active]{opacity:1;transform:none;cursor:default}
        .pg-slide figure{margin:0;position:relative;border:1px solid var(--border-subtle);overflow:hidden;background:#0D1222}
        .pg-slide[data-active] figure{border-color:rgba(224,85,64,.35);box-shadow:0 24px 60px -30px rgba(224,85,64,.45)}
        .pg-slide img{display:block;width:100%;height:auto;aspect-ratio:4/3;user-select:none}
        .pg-patent{position:absolute;top:1rem;left:1rem;font-size:.64rem}
        .pg-slide figcaption{position:absolute;left:0;right:0;bottom:0;padding:1.6rem 1.1rem .9rem;font-family:${MONO};font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--text-primary);
          background:linear-gradient(to top,rgba(10,14,26,.92),rgba(10,14,26,0))}
        .pg-nav{position:absolute;top:50%;transform:translateY(-50%);width:46px;height:46px;display:grid;place-items:center;border-radius:50%;cursor:pointer;
          color:var(--text-primary);background:rgba(10,14,26,.78);border:1px solid var(--border-accent);backdrop-filter:blur(8px);transition:background .25s,opacity .25s,border-color .25s}
        .pg-nav:hover:not(:disabled){background:var(--sun-orange);border-color:var(--sun-orange)}
        .pg-nav:focus-visible{outline:2px solid var(--sun-orange);outline-offset:2px}
        .pg-nav:disabled{opacity:.25;cursor:default}
        .pg-prev{left:calc(50% - var(--slide) / 2 - 23px)} .pg-next{right:calc(50% - var(--slide) / 2 - 23px)}
        .pg-thumbs{display:flex;gap:.55rem;overflow-x:auto;max-width:var(--slide);margin:1rem auto 0;padding:.25rem 3px;scrollbar-width:none;justify-content:safe center;position:relative}
        .pg-thumbs::-webkit-scrollbar{display:none}
        .pg-thumbs button{flex:0 0 auto;padding:0;border:1px solid var(--border-subtle);background:none;cursor:pointer;opacity:.5;transition:opacity .25s,border-color .25s}
        .pg-thumbs button:hover{opacity:.85}
        .pg-thumbs button[aria-pressed="true"]{opacity:1;border-color:var(--sun-orange)}
        .pg-thumbs button:focus-visible{outline:2px solid var(--sun-orange);outline-offset:2px}
        .pg-thumbs img{display:block;width:84px;height:63px}
        @media(max-width:900px){.pg-nav{width:38px;height:38px}.pg-prev{left:.4rem}.pg-next{right:.4rem}.pg-thumbs img{width:64px;height:48px}}
        @media(prefers-reduced-motion:reduce){.pg-slide{transition:none}}
      `}</style>
    </div>
  )
}
