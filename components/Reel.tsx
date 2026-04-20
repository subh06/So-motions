'use client'
import { useEffect, useRef, useState } from 'react'

export default function Reel() {
  const sectionRef = useRef<HTMLElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    let ctx: any
    const init = async () => {
      const { gsap: g } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      g.registerPlugin(ScrollTrigger)
      ctx = g.context(() => {
        g.fromTo(
          '.reel-label',
          { opacity: 0, x: -24 },
          {
            opacity: 1, x: 0, duration: 1,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          }
        )
        g.fromTo(
          '.reel-screen',
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        )
        g.fromTo(
          '.reel-meta',
          { opacity: 0, y: 16 },
          {
            opacity: 1, y: 0, duration: 0.9, stagger: 0.1,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
          }
        )
      }, sectionRef)
    }
    init()
    return () => ctx?.revert()
  }, [])

  return (
    <section
      id="reel"
      ref={sectionRef}
      style={{
        background: '#050505',
        padding: '7rem 2.5rem',
        borderTop: '0.5px solid var(--border)',
        borderBottom: '0.5px solid var(--border)',
      }}
    >
      {/* Section label */}
      <div
        className="reel-label"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontFamily: 'var(--font-body)',
          fontSize: '10px',
          color: 'var(--accent)',
          letterSpacing: '0.15em',
          marginBottom: '3rem',
        }}
      >
        <span style={{ width: '32px', height: '0.5px', background: 'var(--accent)', display: 'inline-block' }} />
        SHOWREEL — 2024
      </div>

      {/* Cinema screen */}
      <div
        className="reel-screen"
        style={{
          position: 'relative',
          maxWidth: '1000px',
          margin: '0 auto',
          aspectRatio: '16/9',
          background: '#0d0d0d',
          border: '0.5px solid rgba(255,255,255,0.08)',
          overflow: 'hidden',
          cursor: 'none',
        }}
      >
        {/* Letterbox bars */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '5%', background: '#000', zIndex: 3, pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '5%', background: '#000', zIndex: 3, pointerEvents: 'none',
        }} />

        {!playing ? (
          /* Thumbnail / play state */
          <div
            onClick={() => setPlaying(true)}
            style={{
              position: 'absolute', inset: 0, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 100%)',
              zIndex: 2,
            }}
          >
            {/* Grid overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
              pointerEvents: 'none',
            }} />

            {/* Accent glow */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(181,242,61,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            {/* Play button */}
            <div
              style={{
                width: '72px', height: '72px',
                border: '1.5px solid var(--accent)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.3s, background 0.3s',
                zIndex: 2,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = 'var(--accent-dim)'
                el.style.transform = 'scale(1.1)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = 'transparent'
                el.style.transform = 'scale(1)'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M6 4L16 10L6 16V4Z" fill="#b5f23d" />
              </svg>
            </div>

            {/* Duration tag */}
            <div style={{
              position: 'absolute', bottom: '1.5rem', right: '1.5rem',
              fontFamily: 'var(--font-body)', fontSize: '10px',
              color: 'var(--text-secondary)', letterSpacing: '0.1em',
            }}>
              2:14 · MOTION + VFX + COMPOSITING
            </div>
          </div>
        ) : (
          /* Vimeo embed — replace VIDEO_ID with your actual Vimeo ID */
          <iframe
            src="https://player.vimeo.com/video/YOUR_VIMEO_ID?autoplay=1&loop=1&title=0&byline=0&portrait=0&color=b5f23d"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        )}
      </div>

      {/* Meta row */}
      <div
        style={{
          maxWidth: '1000px', margin: '2rem auto 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '1rem',
        }}
      >
        {['Motion Graphics', 'Logo Animation', 'VFX Compositing', 'SaaS Explainers', 'Post Production'].map((tag) => (
          <span
            key={tag}
            className="reel-meta"
            style={{
              fontFamily: 'var(--font-body)', fontSize: '10px',
              color: 'var(--text-dim)', letterSpacing: '0.08em',
            }}
          >
            {tag.toUpperCase()}
          </span>
        ))}
      </div>
    </section>
  )
}
