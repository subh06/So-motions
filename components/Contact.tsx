'use client'
import { useEffect, useRef, useState } from 'react'

const projectTypes = ['Motion Design', 'VFX Compositing', 'Post Production', 'Full Package', 'Not Sure Yet']
const budgets = ['Under ₹15k', '₹15k – ₹40k', '₹40k – ₹1L', '₹1L+', 'Let\'s Discuss']

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [form, setForm] = useState({ name: '', email: '', type: '', budget: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    let ctx: any
    const init = async () => {
      const { gsap: g } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      g.registerPlugin(ScrollTrigger)

      ctx = g.context(() => {
        g.fromTo('.contact-headline',
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 1.2, ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        )
        g.fromTo('.contact-form-wrap',
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'expo.out',
            scrollTrigger: { trigger: '.contact-form-wrap', start: 'top 80%' },
          }
        )
      }, sectionRef)
    }
    init()
    return () => ctx?.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Replace YOUR_FORMSPREE_ID with your actual Formspree endpoint
      const res = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', type: '', budget: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '0.5px solid var(--border)',
    padding: '12px 0',
    fontFamily: 'var(--font-body)',
    fontSize: '12px',
    color: 'var(--text-primary)',
    outline: 'none',
    transition: 'border-color 0.2s',
    letterSpacing: '0.04em',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-body)',
    fontSize: '10px',
    color: 'var(--text-dim)',
    letterSpacing: '0.1em',
    display: 'block',
    marginBottom: '4px',
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: '7rem 2.5rem 5rem',
        background: 'var(--bg-2)',
        borderTop: '0.5px solid var(--border)',
      }}
    >
      {/* Big headline */}
      <div className="contact-headline" style={{ marginBottom: '5rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          fontFamily: 'var(--font-body)', fontSize: '10px',
          color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '1.5rem',
        }}>
          <span style={{ width: '32px', height: '0.5px', background: 'var(--accent)', display: 'inline-block' }} />
          CONTACT
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(52px, 9vw, 110px)',
          fontWeight: 700, lineHeight: 0.92,
          color: 'var(--text-primary)',
          maxWidth: '900px',
        }}>
          LET'S MAKE<br />
          SOMETHING{' '}
          <span style={{ color: 'var(--accent)' }}>CINEMATIC</span>
          <span style={{ color: 'var(--text-dim)', fontWeight: 300 }}>.</span>
        </h2>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1.4fr',
        gap: '5rem', alignItems: 'start',
      }}>
        {/* Left — info */}
        <div>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px',
            color: 'var(--text-secondary)', lineHeight: 1.9,
            marginBottom: '2.5rem',
          }}>
            Available for freelance projects, collaborations, and long-term retainers.
            Response within 24 hours.
          </p>

          <a
            href="mailto:hello@so-motions.com"
            style={{
              fontFamily: 'var(--font-display)', fontSize: '22px',
              fontWeight: 600, color: 'var(--text-primary)',
              textDecoration: 'none', letterSpacing: '0.04em',
              borderBottom: '1px solid var(--accent)',
              paddingBottom: '4px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)' }}
          >
            HELLO@SO-MOTIONS.COM
          </a>

          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { label: 'Instagram', val: '@so_motions', href: 'https://instagram.com/so_motions' },
              { label: 'Location', val: 'Kolkata, India', href: null },
              { label: 'Timezone', val: 'IST (UTC+5:30)', href: null },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '0.5px solid var(--border)', paddingBottom: '12px' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '10px', color: 'var(--text-dim)', letterSpacing: '0.08em' }}>
                  {item.label.toUpperCase()}
                </span>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" style={{
                    fontFamily: 'var(--font-body)', fontSize: '10px',
                    color: 'var(--accent)', letterSpacing: '0.06em', textDecoration: 'none',
                  }}>
                    {item.val}
                  </a>
                ) : (
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '10px', color: 'var(--text-secondary)', letterSpacing: '0.06em' }}>
                    {item.val}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="contact-form-wrap">
          {status === 'sent' ? (
            <div style={{
              padding: '3rem', border: '0.5px solid var(--accent)',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: '48px',
                fontWeight: 700, color: 'var(--accent)', marginBottom: '1rem',
              }}>
                RECEIVED
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                I'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Name + Email */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <label style={labelStyle}>YOUR NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="Riya Sharma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = 'var(--accent)' }}
                    onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = 'var(--border)' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="riya@brand.in"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = 'var(--accent)' }}
                    onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = 'var(--border)' }}
                  />
                </div>
              </div>

              {/* Project type */}
              <div>
                <label style={labelStyle}>PROJECT TYPE</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '8px' }}>
                  {projectTypes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, type: t })}
                      style={{
                        fontFamily: 'var(--font-body)', fontSize: '10px',
                        letterSpacing: '0.06em', padding: '6px 12px',
                        border: `0.5px solid ${form.type === t ? 'var(--accent)' : 'var(--border)'}`,
                        background: form.type === t ? 'var(--accent-dim)' : 'transparent',
                        color: form.type === t ? 'var(--accent)' : 'var(--text-dim)',
                        cursor: 'none', transition: 'all 0.15s',
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label style={labelStyle}>BUDGET RANGE</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '8px' }}>
                  {budgets.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setForm({ ...form, budget: b })}
                      style={{
                        fontFamily: 'var(--font-body)', fontSize: '10px',
                        letterSpacing: '0.06em', padding: '6px 12px',
                        border: `0.5px solid ${form.budget === b ? 'var(--accent)' : 'var(--border)'}`,
                        background: form.budget === b ? 'var(--accent-dim)' : 'transparent',
                        color: form.budget === b ? 'var(--accent)' : 'var(--text-dim)',
                        cursor: 'none', transition: 'all 0.15s',
                      }}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label style={labelStyle}>TELL ME ABOUT YOUR PROJECT</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Brief, timeline, references..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    ...inputStyle,
                    borderBottom: '0.5px solid var(--border)',
                    borderLeft: 'none', borderRight: 'none', borderTop: 'none',
                    resize: 'none',
                    paddingTop: '12px',
                  }}
                  onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = 'var(--accent)' }}
                  onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = 'var(--border)' }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '11px',
                  letterSpacing: '0.12em', fontWeight: 700,
                  padding: '16px 32px', width: '100%',
                  background: status === 'sending' ? 'var(--text-dim)' : 'var(--accent)',
                  color: '#000', border: 'none',
                  cursor: status === 'sending' ? 'not-allowed' : 'none',
                  transition: 'background 0.2s',
                  marginTop: '0.5rem',
                }}
                onMouseEnter={(e) => {
                  if (status !== 'sending') (e.currentTarget as HTMLButtonElement).style.background = '#c9ff4f'
                }}
                onMouseLeave={(e) => {
                  if (status !== 'sending') (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)'
                }}
              >
                {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE →'}
              </button>

              {status === 'error' && (
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: '#ff4d4d', textAlign: 'center' }}>
                  Something went wrong. Email me directly.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
