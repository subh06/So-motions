'use client'
import { useEffect, useRef, useState } from 'react'

const services = [
  {
    num: '01',
    title: 'Motion Design',
    short: 'MOTION',
    desc: 'Logo animations, UI micro-interactions, SaaS explainer videos, and Lottie-ready files. From brief to delivery — dark, cinematic, brand-aligned.',
    deliverables: ['Logo Animation', 'Explainer Video', 'UI Motion', 'Lottie Export', 'Social Reels'],
    from: '₹15,000',
  },
  {
    num: '02',
    title: 'VFX Compositing',
    short: 'VFX',
    desc: 'Green screen keying, motion tracking, 3D integration, and cinematic colour work. Built for indie films, brand films, and commercial production.',
    deliverables: ['VFX Composite', 'Motion Tracking', '3D Integration', 'Green Screen', 'Title Sequences'],
    from: '₹25,000',
  },
  {
    num: '03',
    title: 'Post Production',
    short: 'POST',
    desc: 'End-to-end editing and finishing in DaVinci Resolve. Cut, grade, mix, deliver. For brand films, reels, and documentary-style content.',
    deliverables: ['Video Editing', 'Colour Grade', 'Sound Mix', 'Export Mastering', 'Multi-format'],
    from: '₹12,000',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    let ctx: any
    const init = async () => {
      const { gsap: g } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      g.registerPlugin(ScrollTrigger)

      ctx = g.context(() => {
        g.fromTo('.services-header',
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          }
        )
        g.fromTo('.service-card',
          { opacity: 0, y: 60 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.15,
            scrollTrigger: { trigger: '.services-grid', start: 'top 80%' },
          }
        )
      }, sectionRef)
    }
    init()
    return () => ctx?.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        padding: '7rem 2.5rem',
        background: 'var(--bg)',
        borderTop: '0.5px solid var(--border)',
      }}
    >
      {/* Header */}
      <div className="services-header" style={{ marginBottom: '3rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          fontFamily: 'var(--font-body)', fontSize: '10px',
          color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '1rem',
        }}>
          <span style={{ width: '32px', height: '0.5px', background: 'var(--accent)', display: 'inline-block' }} />
          SERVICES
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 7vw, 88px)',
            fontWeight: 700, color: 'var(--text-primary)',
            lineHeight: 0.92,
          }}>
            WHAT I<br />
            <span style={{ color: 'var(--text-dim)', fontWeight: 300 }}>DELIVER</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '11px',
            color: 'var(--text-secondary)', maxWidth: '280px',
            lineHeight: 1.8, textAlign: 'right',
          }}>
            Each project is scoped individually. Prices shown are starting points — final quote after brief.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div
        className="services-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'var(--border)',
        }}
      >
        {services.map((s, i) => (
          <div
            key={s.num}
            className="service-card"
            style={{
              background: active === i ? 'rgba(181,242,61,0.04)' : 'var(--bg)',
              padding: '2.5rem 2rem',
              cursor: 'none',
              transition: 'background 0.3s',
              borderTop: active === i ? '2px solid var(--accent)' : '2px solid transparent',
            }}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
          >
            {/* Number */}
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '10px',
              color: active === i ? 'var(--accent)' : 'var(--text-dim)',
              letterSpacing: '0.1em', marginBottom: '2rem',
              transition: 'color 0.2s',
            }}>
              {s.num}
            </div>

            {/* Title */}
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 4vw, 58px)',
              fontWeight: 700, lineHeight: 0.9,
              color: active === i ? 'var(--text-primary)' : 'var(--text-secondary)',
              letterSpacing: '0.02em',
              marginBottom: '1.5rem',
              transition: 'color 0.2s',
            }}>
              {s.short}
            </h3>

            {/* Divider */}
            <div style={{
              height: '0.5px',
              background: active === i ? 'rgba(181,242,61,0.3)' : 'var(--border)',
              marginBottom: '1.5rem',
              transition: 'background 0.2s',
            }} />

            {/* Description */}
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '12px',
              color: 'var(--text-secondary)', lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}>
              {s.desc}
            </p>

            {/* Deliverables */}
            <div style={{ marginBottom: '2rem' }}>
              {s.deliverables.map((d) => (
                <div key={d} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  fontFamily: 'var(--font-body)', fontSize: '10px',
                  color: 'var(--text-dim)', letterSpacing: '0.06em',
                  padding: '5px 0',
                  borderBottom: '0.5px solid rgba(255,255,255,0.03)',
                }}>
                  <span style={{ color: 'var(--accent)', fontSize: '8px' }}>▶</span>
                  {d}
                </div>
              ))}
            </div>

            {/* Price */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-body)', fontSize: '9px',
                  color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: '2px',
                }}>
                  STARTING FROM
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '28px',
                  fontWeight: 700, color: active === i ? 'var(--accent)' : 'var(--text-primary)',
                  transition: 'color 0.2s',
                }}>
                  {s.from}
                </div>
              </div>
              <a
                href="#contact"
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '10px',
                  letterSpacing: '0.08em', padding: '10px 16px',
                  border: `0.5px solid ${active === i ? 'var(--accent)' : 'var(--border)'}`,
                  color: active === i ? 'var(--accent)' : 'var(--text-dim)',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
              >
                GET QUOTE →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
