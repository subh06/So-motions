'use client'
import { useEffect, useRef } from 'react'

const tools = [
  'After Effects', 'DaVinci Resolve', 'Blender',
  'Fusion', 'Premiere Pro', 'Photoshop',
  'GSAP', 'Lottie', 'SynthEyes',
]

const stats = [
  { value: '40+', label: 'Projects' },
  { value: '4+', label: 'Years' },
  { value: '3', label: 'Continents' },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let ctx: any
    const init = async () => {
      const { gsap: g } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      g.registerPlugin(ScrollTrigger)

      ctx = g.context(() => {
        g.fromTo('.about-img',
          { opacity: 0, x: -40, scale: 0.96 },
          {
            opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        )
        g.fromTo('.about-text-block',
          { opacity: 0, x: 40 },
          {
            opacity: 1, x: 0, duration: 1.1, ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        )
        g.fromTo('.about-stat',
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out',
            scrollTrigger: { trigger: '.about-stats', start: 'top 85%' },
          }
        )
        g.fromTo('.tool-badge',
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1, scale: 1, duration: 0.5, stagger: 0.04, ease: 'back.out(1.4)',
            scrollTrigger: { trigger: '.tools-grid', start: 'top 85%' },
          }
        )
      }, sectionRef)
    }
    init()
    return () => ctx?.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        padding: '7rem 2.5rem',
        background: 'var(--bg-2)',
        borderTop: '0.5px solid var(--border)',
      }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'start',
        maxWidth: '1100px',
      }}>

        {/* Left — portrait placeholder */}
        <div className="about-img">
          <div style={{
            aspectRatio: '4/5',
            background: 'var(--bg-3)',
            border: '0.5px solid var(--border)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Placeholder — replace with your <Image /> */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, #111 0%, #1a1a1a 50%, #0d0d0d 100%)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '12px',
            }}>
              <div style={{
                width: '60px', height: '60px', border: '0.5px solid var(--accent)',
                borderRadius: '50%', display: 'flex', alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--accent)', fontWeight: 700 }}>S</span>
              </div>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '10px',
                color: 'var(--text-dim)', letterSpacing: '0.1em',
              }}>
                REPLACE WITH YOUR PHOTO
              </p>
            </div>

            {/* Accent corner lines */}
            <div style={{ position: 'absolute', top: '1rem', left: '1rem', width: '24px', height: '24px', borderTop: '1.5px solid var(--accent)', borderLeft: '1.5px solid var(--accent)' }} />
            <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', width: '24px', height: '24px', borderBottom: '1.5px solid var(--accent)', borderRight: '1.5px solid var(--accent)' }} />
          </div>

          {/* Stats row under photo */}
          <div
            className="about-stats"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', marginTop: '1px', background: 'var(--border)', gap: '1px' }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="about-stat"
                style={{
                  background: 'var(--bg-3)', padding: '1.25rem 1rem',
                  textAlign: 'center',
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '36px',
                  fontWeight: 700, color: 'var(--accent)', lineHeight: 1,
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontFamily: 'var(--font-body)', fontSize: '10px',
                  color: 'var(--text-dim)', letterSpacing: '0.08em',
                  marginTop: '4px',
                }}>
                  {s.label.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — text */}
        <div className="about-text-block">
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            fontFamily: 'var(--font-body)', fontSize: '10px',
            color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '1.5rem',
          }}>
            <span style={{ width: '32px', height: '0.5px', background: 'var(--accent)', display: 'inline-block' }} />
            ABOUT
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(42px, 5vw, 64px)',
            fontWeight: 700, lineHeight: 0.92,
            color: 'var(--text-primary)', marginBottom: '2rem',
          }}>
            THE PERSON<br />
            <span style={{ color: 'var(--text-dim)', fontWeight: 300 }}>BEHIND THE FRAME</span>
          </h2>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '13px',
            color: 'var(--text-secondary)', lineHeight: 1.9,
            marginBottom: '1.5rem',
          }}>
            I'm Souvik — a self-taught motion designer and VFX artist based in Kolkata, India.
            I build under <span style={{ color: 'var(--accent)' }}>@so_motions</span>, with a focus on
            cinematic post-production: editing, compositing, and 3D integration for brands and film.
          </p>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '13px',
            color: 'var(--text-secondary)', lineHeight: 1.9,
            marginBottom: '2.5rem',
          }}>
            My work draws from filmmakers like Nolan and Snyder — where every frame carries intention.
            I bring that sensibility to motion design, whether it's a 20-second logo reveal or a full
            VFX composite. Dark, deliberate, and cinematic by default.
          </p>

          {/* Tools */}
          <div>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '10px',
              color: 'var(--text-dim)', letterSpacing: '0.1em',
              marginBottom: '1rem',
            }}>
              TOOLS & STACK
            </p>
            <div className="tools-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="tool-badge"
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '11px',
                    color: 'var(--text-secondary)', letterSpacing: '0.05em',
                    border: '0.5px solid var(--border)', padding: '6px 12px',
                    transition: 'border-color 0.2s, color 0.2s',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLSpanElement
                    el.style.borderColor = 'var(--accent)'
                    el.style.color = 'var(--accent)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLSpanElement
                    el.style.borderColor = 'var(--border)'
                    el.style.color = 'var(--text-secondary)'
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1.5rem' }}>
            {[
              { label: 'Instagram', href: 'https://instagram.com/so_motions' },
              { label: 'LinkedIn', href: '#' },
              { label: 'Behance', href: '#' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '10px',
                  color: 'var(--text-dim)', letterSpacing: '0.08em',
                  textDecoration: 'none',
                  borderBottom: '0.5px solid var(--border)',
                  paddingBottom: '2px',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--accent)'
                  el.style.borderColor = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--text-dim)'
                  el.style.borderColor = 'var(--border)'
                }}
              >
                {link.label.toUpperCase()} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
