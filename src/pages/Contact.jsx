import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRightIcon } from '../components/icons'
import { m } from 'framer-motion'
import useSeo from '../hooks/useSeo'
import { BUSINESS, waLink } from '../data/business'

const FIELDS = [
  { name: 'name',    label: 'Full Name',              type: 'text',  placeholder: 'Your Name',        required: true,  autoComplete: 'name' },
  { name: 'company', label: 'Company / Organization (optional)', type: 'text', placeholder: 'Solar EPC Ltd.', required: false, autoComplete: 'organization' },
  { name: 'email',   label: 'Email Address',          type: 'email', placeholder: 'sample@gmail.com', required: true,  autoComplete: 'email' },
  { name: 'phone',   label: 'Phone Number',           type: 'tel',   placeholder: '9999999999',       required: true,  autoComplete: 'tel' },
]

const REQUIREMENTS = [
  { value: 'mono',   label: 'Mono Rail System' },
  { value: 'mini',   label: 'Mini Rail System' },
  { value: 'long',   label: 'Long Rail System' },
  { value: 'seam',   label: 'Standing Seam System' },
  { value: 'inclined', label: 'Inclined System' },
  { value: 'frp',    label: 'FRP Walkway' },
  { value: 'other',  label: 'Other / General Consultation' },
]

// Extra details for a detailed BOM (bill of materials) request
const BOM_FIELDS = [
  { name: 'roofType',  label: 'Roof type', options: ['Trapezoidal metal sheet (tin shed)', 'Standing seam metal roof', 'Asbestos / cement sheet', 'RCC flat roof', 'Other'] },
  { name: 'roofSheet', label: 'Sheet profile and purlin spacing', placeholder: 'e.g. crest pitch 200 mm, purlins at 1.2 m' },
  { name: 'module',    label: 'Module make, wattage and size', placeholder: 'e.g. 550 Wp, 2279 x 1134 x 35 mm' },
  { name: 'orientation', label: 'Panel orientation', options: ['Portrait', 'Landscape', 'Not sure'] },
  { name: 'systemKw',  label: 'System size (kWp)', type: 'number', placeholder: 'e.g. 250' },
  { name: 'site',      label: 'Site location (city, state / country)', placeholder: 'e.g. Ludhiana, Punjab' },
]
const BOM_EMPTY = Object.fromEntries(BOM_FIELDS.map(f => [f.name, '']))

// Above the fold: slide only, never opacity 0, so the H1 (LCP) paints from the prerendered HTML
const fadeUp = { hidden:{y:28}, show:{y:0,transition:{duration:0.7,ease:[0.16,1,0.3,1]}} }

const Contact = () => {
  useSeo('/contact')
  const [form, setForm]       = useState({ name:'', company:'', email:'', phone:'', requirement:'', message:'', botcheck:false })
  const [status, setStatus]   = useState('idle') // idle | loading | sent | error
  const [errorMsg, setErrorMsg] = useState('')
  const [bom, setBom]         = useState(false)
  const [bomData, setBomData] = useState(BOM_EMPTY)
  const [params]              = useSearchParams()
  // /contact?bom=1 (linked from the accessories page) opens the BOM details
  // Opened after hydration (not at first render) so it matches the prerendered HTML.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (params.get('bom')) setBom(true) }, [params])
  const handleBom = e => setBomData(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      const requirementLabel = REQUIREMENTS.find(r => r.value === form.requirement)?.label || form.requirement || 'Not specified'

      // 1. Lead notification → Web3Forms (client-side; determines success)
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || 'ce080276-f9f7-4b7d-a791-f2553f5da3ee',
          botcheck: form.botcheck, // honeypot — Web3Forms rejects the submission if a bot ticks it
          subject: `${bom ? 'BOM request' : 'New Enquiry'} from ${form.name} — ${requirementLabel}`,
          from_name: form.name,
          email: form.email,
          phone: form.phone || '—',
          company: form.company || '—',
          requirement: requirementLabel,
          message: form.message || '—',
          ...(bom ? {
            detailed_bom_requested: 'Yes',
            ...Object.fromEntries(BOM_FIELDS.map(f => [f.label, bomData[f.name] || '—'])),
          } : {}),
        }),
      })
      const data = await res.json()

      if (data.success) {
        // 2. Customer auto-reply from sales@sunmount.in → our Resend function
        //    (fire-and-forget; must never block or fail the submission)
        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: form.name, email: form.email }),
        }).catch(() => {})

        setStatus('sent')
      } else {
        setErrorMsg(data.message || 'Submission failed')
        setStatus('error')
      }
    } catch (err) {
      console.error('Contact form error:', err)
      setErrorMsg(err.message || 'Network error')
      setStatus('error')
    }
  }

  const inputStyle = {
    width:'100%', padding:'0.85rem 1rem',
    background:'var(--bg-elevated)', border:'1px solid var(--border-subtle)',
    color:'var(--text-primary)', fontFamily:"'Montserrat', 'Montserrat Fallback', sans-serif", fontSize:'0.9rem',
    outline:'none', transition:'border-color 0.3s',
  }

  return (
    <main style={{ paddingTop:'80px', minHeight:'100vh', background:'var(--bg-base)' }}>

      {/* Page header */}
      <div style={{ padding:'5rem 0 4rem', background:'linear-gradient(180deg, var(--bg-deep) 0%, var(--bg-base) 100%)', borderBottom:'1px solid var(--border-subtle)', position:'relative' }}>
        <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'var(--gradient-sun)' }} />
        <div className="container">
          <m.div variants={fadeUp} initial="hidden" animate="show">
            <div className="section-label">CONTACT US</div>
            <h1 style={{ fontSize:'clamp(2.5rem, 6vw, 5rem)', maxWidth:760 }}>
              Request a Solar Mounting<br /><span className="gradient-text">Structure Quote.</span>
            </h1>
            <p style={{ color:'var(--text-secondary)', fontSize:'1.02rem', lineHeight:1.75, maxWidth:640, marginTop:'1.2rem' }}>
              Tell us your roof type, system size in kW and site location. Our engineers recommend the right
              Mono Rail, Mini Rail, Long Rail, Standing Seam or Inclined system and reply within 24 hours
              with a quote and the product catalogue.
            </p>
          </m.div>
        </div>
      </div>

      <div className="container" style={{ padding:'5rem 2rem' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'5rem', alignItems:'start' }} className="contact-grid">

          {/* Form */}
          <m.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay:0.15 }}>
            {status === 'sent' ? (
              <div style={{ padding:'3rem', background:'var(--bg-elevated)', border:'1px solid var(--border-accent)', textAlign:'center' }}>
                <div style={{ fontSize:'3rem', marginBottom:'1rem', color:'var(--sun-orange)' }}>✓</div>
                <h2 role="status" style={{ fontSize:'1.6rem', marginBottom:'0.8rem', color:'var(--sun-orange)' }}>Message Sent!</h2>
                <p style={{ color:'var(--text-secondary)' }}>Thank you for reaching out. Our team will get back to you within 24 hours — please check your email for our catalogue.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1.2rem' }}>
                {/* Honeypot: hidden from people and assistive tech, bots tend to fill it */}
                <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off"
                  checked={form.botcheck} onChange={e => setForm(p => ({ ...p, botcheck: e.target.checked }))}
                  style={{ position:'absolute', left:'-9999px', width:1, height:1, opacity:0 }} />
                {FIELDS.map(({ name, label, type, placeholder, required, autoComplete }) => (
                  <div key={name}>
                    <label htmlFor={`contact-${name}`} style={{ display:'block', fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.68rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--aluminum-mid)', marginBottom:'0.5rem' }}>{label}</label>
                    <input id={`contact-${name}`} name={name} type={type} placeholder={placeholder} value={form[name]} onChange={handleChange}
                      required={required} autoComplete={autoComplete} {...(type === 'tel' ? { inputMode: 'tel', pattern: '[+0-9 ()-]{7,20}', title: 'Phone number, digits only (e.g. 9876543210 or +91 98765 43210)' } : {})}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor='var(--sun-orange)'}
                      onBlur={e => e.target.style.borderColor='var(--border-subtle)'} />
                  </div>
                ))}

                <div>
                  <label style={{ display:'block', fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.68rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--aluminum-mid)', marginBottom:'0.5rem' }} htmlFor="contact-requirement">Product Requirement</label>
                  <select id="contact-requirement" name="requirement" value={form.requirement} onChange={handleChange}
                    style={{ ...inputStyle, cursor:'pointer' }}
                    onFocus={e => e.target.style.borderColor='var(--sun-orange)'}
                    onBlur={e => e.target.style.borderColor='var(--border-subtle)'}>
                    <option value="">Select product type…</option>
                    {REQUIREMENTS.map(r => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </div>


                <div style={{ padding:'1rem 1.1rem', background:'var(--bg-elevated)', border:'1px solid var(--border-subtle)' }}>
                  <label htmlFor="contact-bom" style={{ display:'flex', gap:'0.7rem', alignItems:'flex-start', cursor:'pointer', color:'var(--text-primary)', fontSize:'0.92rem', lineHeight:1.5 }}>
                    <input id="contact-bom" type="checkbox" checked={bom} onChange={e => setBom(e.target.checked)} style={{ marginTop:'0.25rem', accentColor:'var(--sun-orange)' }} />
                    <span><strong>I need a detailed BOM</strong> (bill of materials with rail, clamp, fastener and EPDM quantities for my roof)</span>
                  </label>
                  {bom && (
                    <div style={{ display:'grid', gap:'1rem', marginTop:'1.1rem' }}>
                      <p style={{ color:'var(--text-secondary)', fontSize:'0.88rem', lineHeight:1.65, margin:0 }}>
                        The more of this you share, the closer the BOM is to the final quantities. Roof drawings or photos can be sent by reply to our email or on WhatsApp.
                      </p>
                      {BOM_FIELDS.map(f => (
                        <div key={f.name}>
                          <label htmlFor={`bom-${f.name}`} style={{ display:'block', fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.68rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--aluminum-mid)', marginBottom:'0.5rem' }}>{f.label}</label>
                          {f.options ? (
                            <select id={`bom-${f.name}`} name={f.name} value={bomData[f.name]} onChange={handleBom} style={{ ...inputStyle, cursor:'pointer' }} onFocus={e => e.target.style.borderColor='var(--sun-orange)'} onBlur={e => e.target.style.borderColor='var(--border-subtle)'}>
                              <option value="">Select…</option>
                              {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                          ) : (
                            <input id={`bom-${f.name}`} name={f.name} type={f.type || 'text'} placeholder={f.placeholder} value={bomData[f.name]} onChange={handleBom} style={inputStyle} onFocus={e => e.target.style.borderColor='var(--sun-orange)'} onBlur={e => e.target.style.borderColor='var(--border-subtle)'} {...(f.type === 'number' ? { min: 1, inputMode: 'decimal' } : {})} />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display:'block', fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.68rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--aluminum-mid)', marginBottom:'0.5rem' }} htmlFor="contact-message">Message / Project Details</label>
                  <textarea id="contact-message" name="message" rows={5} placeholder="Describe your project — roof type, number of panels, location..."
                    value={form.message} onChange={handleChange}
                    style={{ ...inputStyle, resize:'vertical', minHeight:130 }}
                    onFocus={e => e.target.style.borderColor='var(--sun-orange)'}
                    onBlur={e => e.target.style.borderColor='var(--border-subtle)'} />
                </div>

                {status === 'error' && (
                  <div style={{ padding:'0.75rem 1rem', background:'rgba(224,85,64,0.08)', border:'1px solid var(--border-accent)', color:'var(--sun-orange)', fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.72rem', letterSpacing:'0.05em' }}>
                    {errorMsg || 'Something went wrong.'} Please email us directly at sales@sunmount.in
                  </div>
                )}

                <button type="submit" className="btn-primary"
                  style={{ justifyContent:'center', fontSize:'0.9rem', opacity: status === 'loading' ? 0.7 : 1 }}
                  disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending…' : <>Send Message <ArrowRightIcon /></>}
                </button>
              </form>
            )}
          </m.div>

          {/* Contact info */}
          <m.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay:0.28 }}
            style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
            {[
              { label:'FACTORY & OFFICE', lines:[BUSINESS.legalName, `${BUSINESS.street},`, `${BUSINESS.locality}, ${BUSINESS.region} ${BUSINESS.postalCode}`] },
              { label:'OPENING HOURS', lines:['Monday – Saturday: 9:00 am – 6:00 pm','Sunday: closed'] },
              { label:'PHONE',        lines:BUSINESS.phones.map(p => ({ text: p.display, href: `tel:${p.tel}`, note: p.whatsapp ? ' (WhatsApp)' : '' })) },
              { label:'EMAIL',        lines:[{ text: BUSINESS.email, href: `mailto:${BUSINESS.email}` }] },
              { label:'SUPPLY COVERAGE', lines:['Pan India','International — export enquiries welcome (Bangladesh, Sri Lanka, UAE / Middle East, Thailand)'] },
            ].map((item, i) => (
              <div key={i} style={{ padding:'1.8rem', background:'var(--bg-elevated)', border:'1px solid var(--border-subtle)', borderLeft:'2px solid var(--sun-orange)' }}>
                <div style={{ fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.65rem', letterSpacing:'0.2em', color:'var(--sun-orange)', marginBottom:'0.6rem' }}>// {item.label}</div>
                {item.lines.map((line, j) => (
                  <div key={j} style={{ fontSize:'0.95rem', color:'var(--text-primary)', lineHeight:1.6 }}>
                    {line.href ? <a href={line.href} style={{ color:'var(--text-primary)', textDecoration:'underline', textDecorationColor:'var(--border-accent)', textUnderlineOffset:3 }}>{line.text}</a> : line}{line.note}
                  </div>
                ))}
              </div>
            ))}
            <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap' }}>
              <a href={waLink('Hi SunMount, I would like a quote for solar mounting structures.')} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize:'0.8rem' }}>
                Chat on WhatsApp <ArrowRightIcon />
              </a>
              <a href={BUSINESS.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ fontSize:'0.8rem' }}>
                Review us on Google
              </a>
            </div>
            <div style={{ padding:'1.8rem', background:'var(--bg-elevated)', border:'1px solid var(--border-subtle)' }}>
              <div style={{ fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.65rem', letterSpacing:'0.2em', color:'var(--aluminum-mid)', marginBottom:'1rem' }}>// CERTIFICATIONS</div>
              <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap' }}>
                {['ISO Certified','MSME Registered','Made in India'].map(c => (
                  <span key={c} style={{ padding:'0.3rem 0.75rem', background:'rgba(255,107,26,0.08)', border:'1px solid var(--border-accent)', fontFamily:"'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize:'0.65rem', letterSpacing:'0.1em', color:'var(--sun-orange-bright)', textTransform:'uppercase' }}>{c}</span>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </div>

      {/* Factory map — lazy iframe with a fixed aspect ratio, so it never shifts the layout */}
      <section className="container" style={{ padding:'0 2rem 5rem' }} aria-labelledby="map-heading">
        <h2 id="map-heading" style={{ fontSize:'clamp(1.4rem, 3vw, 2rem)', marginBottom:'0.6rem' }}>Find the SunMount factory</h2>
        <p style={{ color:'var(--text-secondary)', lineHeight:1.75, marginBottom:'1.2rem', maxWidth:760 }}>
          {BUSINESS.addressLine}. Plus code {BUSINESS.plusCode}. Open {BUSINESS.hoursText}.{' '}
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" style={{ color:'var(--sun-orange)', textDecoration:'underline', textUnderlineOffset:3 }}>Open in Google Maps</a>
        </p>
        <div style={{ position:'relative', aspectRatio:'16 / 7', minHeight:280, border:'1px solid var(--border-subtle)', background:'var(--bg-elevated)' }}>
          <iframe
            title="Map of the SunMount factory on Bajekan Road, Sirsa, Haryana"
            src={BUSINESS.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            style={{ position:'absolute', inset:0, width:'100%', height:'100%', border:0 }}
          />
        </div>
      </section>

      <style>{`@media(max-width:900px){.contact-grid{grid-template-columns:1fr!important;gap:3rem!important}}`}</style>
    </main>
  )
}

export default Contact
