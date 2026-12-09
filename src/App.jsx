import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, Suspense } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { MotionConfig, LazyMotion } from 'framer-motion'

// Animation features load in their own chunk so they stay out of the critical bundle
const loadMotionFeatures = () => import('./motionFeatures').then(r => r.default)
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import PriceConverter from './components/PriceConverter'
import Home from './pages/Home'
import './index.css'

// Lazy route components live in src/lazyRoutes.js (with preloadRoute for main.jsx)
import { Contact, Products, ProductDetail, Careers, NotFound, Blog, BlogPost, Faq, Accessories, About, Landing, LANDING_PATHS } from './lazyRoutes'

const RouteFallback = () => (
  <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: 46, height: 46, borderRadius: '50%', border: '3px solid var(--border-subtle)', borderTopColor: 'var(--sun-orange)', animation: 'spin 0.8s linear infinite' }} />
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
  </div>
)

function ScrollHandler() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.querySelector(hash)
        // Only anchor-scroll when a real element has that id.
        // Product-page hashes (#mono/#mini/…) select a tab — scroll to top instead.
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }, 120)
      return () => clearTimeout(timer)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [hash, pathname])
  return null
}

// Router-agnostic shell — wrapped in BrowserRouter here and in StaticRouter by
// src/entry-server.jsx, which prerenders every route at build time.
export function AppShell() {
  // reducedMotion="user": framer-motion skips transform animations when the OS asks for less motion
  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <ScrollHandler />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <PriceConverter />
      <div id="main-content" tabIndex={-1}>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/accessories" element={<Accessories />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          {LANDING_PATHS.map(p => <Route key={p} path={p} element={<Landing />} />)}
          <Route path="/careers" element={<Careers />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </div>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
    </LazyMotion>
  )
}

function App() {
  return (
    <Router>
      <AppShell />
      <Analytics />
      <SpeedInsights />
    </Router>
  )
}

export default App
