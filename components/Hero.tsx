'use client'
import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let gsap: any
    let ctx: any

    const init = async () => {
      const { gsap: g, ScrollTrigger } = await import('gsap').then(async (m) => {
        const st = await import('gsap/ScrollTrigger')
        m.default.registerPlugin(st.ScrollTrigger)
        return { gsap: m.default, ScrollTrigger: st.ScrollTrigger }
      })
      gsap = g

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

        tl.fromTo(
          '.hero-eyebrow',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.9, delay: 0.3 }
        )
          .fromTo(
            '.hero-line',
            { opacity: 0, y: 80, skewY: 4 },
            { opacity: 1, y: 0, skewY: 0, duration: 1.1, stagger: 0.12 },
            '-=0.5'
          )
          .fromTo(
            '.hero-sub',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.9 },
            '-=0.4'
          )
          .fromTo(
            '.hero-ctas',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8 },
            '-=0.5'
          )
          .fromTo(
            '.hero-scroll',
            { opacity: 0 },
            { opacity: 1, duration: 1 },
            '-=0.3'
          )

        // Scroll parallax on headline
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          onUpdate: (self) => {
            gsap.set('.hero-headline', { y: self.progress * 80 })
          },
        })
      }, containerRef)
    }

    init()
    return () => ctx?.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className={styles.hero}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 2.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(181,242,61,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Horizontal lines - cinematic frame */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: '0.5px',
            background: 'var(--border)',
            top: `${25 + i * 25}%`,
            pointerEvents: 'none',
          }}
        />
      ))}

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1100px' }}>
        {/* Eyebrow */}
        <div
          className="hero-eyebrow"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '11px',
            letterSpacing: '0.15em',
            color: 'var(--accent)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '32px',
              height: '0.5px',
              background: 'var(--accent)',
            }}
          />
          MOTION DESIGNER · VFX ARTIST · KOLKATA
        </div>

        {/* Main headline */}
        <div className="hero-headline" style={{ overflow: 'hidden' }}>
          {['CRAFTING', 'CINEMATIC', 'MOTION'].map((word) => (
            <div
              key={word}
              className="hero-line"
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(72px, 12vw, 148px)',
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: '-0.01em',
                color: 'var(--text-primary)',
              }}
            >
              {word === 'CINEMATIC' ? (
                <>
                  CINE
                  <span style={{ color: 'var(--accent)', fontWeight: 300 }}>MATIC</span>
                </>
              ) : (
                word
              )}
            </div>
          ))}
        </div>

        {/* Sub */}
        <p
          className="hero-sub"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            marginTop: '2rem',
            maxWidth: '420px',
            lineHeight: 1.8,
          }}
        >
          After Effects · DaVinci Resolve · Blender
          <br />
          Logo animation, SaaS explainers, VFX compositing.
          <br />
          40+ completed projects.
        </p>

        {/* CTAs */}
        <div
          className="hero-ctas"
          style={{ display: 'flex', gap: '16px', marginTop: '2.5rem', alignItems: 'center' }}
        >
          <a
            href="#work"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              padding: '14px 28px',
              background: 'var(--accent)',
              color: '#000',
              textDecoration: 'none',
              fontWeight: 700,
              transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = '#c9ff4f'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = 'var(--accent)'
              el.style.transform = 'translateY(0)'
            }}
          >
            VIEW WORK
          </a>
          <a
            href="#reel"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              padding: '14px 28px',
              border: '0.5px solid rgba(255,255,255,0.15)',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.borderColor = 'var(--accent)'
              el.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.borderColor = 'rgba(255,255,255,0.15)'
              el.style.color = 'var(--text-primary)'
            }}
          >
            ▶ WATCH REEL
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-scroll"
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontFamily: 'var(--font-body)',
          fontSize: '10px',
          color: 'var(--text-dim)',
          letterSpacing: '0.1em',
        }}
      >
        <div
          style={{
            width: '1px',
            height: '48px',
            background:
              'linear-gradient(to bottom, var(--accent), transparent)',
            animation: 'scrollLine 2s ease-in-out infinite',
          }}
        />
        SCROLL
        <style>{`
          @keyframes scrollLine {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            51% { transform: scaleY(1); transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
          }
        `}</style>
      </div>

      {/* Frame counter — cinematic detail */}
      <div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          right: '2.5rem',
          fontFamily: 'var(--font-body)',
          fontSize: '10px',
          color: 'var(--text-dim)',
          letterSpacing: '0.1em',
        }}
      >
        01 / 06
      </div>
    </section>
  )
}
