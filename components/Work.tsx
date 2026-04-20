'use client'
import { useEffect, useRef } from 'react'

const projects = [
  {
    id: '01',
    title: 'Brand Motion Identity',
    client: 'SaaS Startup',
    category: 'Motion Design',
    tags: ['Logo Animation', 'UI Motion', 'Lottie'],
    size: 'large',
    accent: false,
  },
  {
    id: '02',
    title: 'Product Launch Film',
    client: 'D2C Brand',
    category: 'VFX + Edit',
    tags: ['3D Composite', 'Color Grade'],
    size: 'small',
    accent: true,
  },
  {
    id: '03',
    title: 'Explainer Series',
    client: 'Fintech Co.',
    category: 'Motion Design',
    tags: ['Script', 'Animation', 'VO Edit'],
    size: 'small',
    accent: false,
  },
  {
    id: '04',
    title: 'Title Sequence',
    client: 'Indie Film',
    category: 'VFX Compositing',
    tags: ['After Effects', 'Fusion'],
    size: 'large',
    accent: false,
  },
  {
    id: '05',
    title: 'Automotive Reveal',
    client: 'Dealership',
    category: 'Cinema VFX',
    tags: ['Blender', 'DaVinci'],
    size: 'small',
    accent: true,
  },
]

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={cardRef}
      className="project-card reveal"
      style={{
        gridColumn: project.size === 'large' ? 'span 2' : 'span 1',
        position: 'relative',
        background: project.accent ? 'var(--accent-glow)' : 'var(--bg-2)',
        border: `0.5px solid ${project.accent ? 'rgba(181,242,61,0.2)' : 'var(--border)'}`,
        padding: '2rem',
        cursor: 'none',
        transition: 'border-color 0.3s, background 0.3s',
        minHeight: project.size === 'large' ? '320px' : '240px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'var(--accent)'
        el.style.background = 'rgba(181,242,61,0.04)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = project.accent ? 'rgba(181,242,61,0.2)' : 'var(--border)'
        el.style.background = project.accent ? 'var(--accent-glow)' : 'var(--bg-2)'
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />

      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 1 }}>
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: '10px',
          color: 'var(--accent)', letterSpacing: '0.1em',
        }}>
          {project.id}
        </span>
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: '10px',
          color: 'var(--text-dim)', letterSpacing: '0.08em',
          border: '0.5px solid var(--border)', padding: '4px 10px',
        }}>
          {project.category.toUpperCase()}
        </span>
      </div>

      {/* Title */}
      <div style={{ zIndex: 1 }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: project.size === 'large' ? 'clamp(36px, 4vw, 56px)' : '32px',
          fontWeight: 700, letterSpacing: '0.02em',
          color: 'var(--text-primary)', lineHeight: 0.95,
          marginBottom: '0.75rem',
        }}>
          {project.title.toUpperCase()}
        </h3>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '11px',
          color: 'var(--text-secondary)', marginBottom: '1rem',
        }}>
          {project.client}
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {project.tags.map((tag) => (
            <span key={tag} style={{
              fontFamily: 'var(--font-body)', fontSize: '10px',
              color: 'var(--text-dim)', letterSpacing: '0.06em',
              border: '0.5px solid var(--border)', padding: '3px 8px',
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Arrow */}
      <div style={{
        position: 'absolute', bottom: '1.5rem', right: '1.5rem',
        fontFamily: 'var(--font-display)', fontSize: '28px',
        color: 'var(--text-dim)', zIndex: 1,
        transition: 'color 0.2s, transform 0.2s',
      }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement
          el.style.color = 'var(--accent)'
          el.style.transform = 'translate(4px, -4px)'
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement
          el.style.color = 'var(--text-dim)'
          el.style.transform = 'translate(0, 0)'
        }}
      >
        ↗
      </div>
    </div>
  )
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let ctx: any
    const init = async () => {
      const { gsap: g } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      g.registerPlugin(ScrollTrigger)

      ctx = g.context(() => {
        g.fromTo(
          '.work-header',
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          }
        )

        g.utils.toArray('.project-card').forEach((card: any, i: number) => {
          g.fromTo(card,
            { opacity: 0, y: 50 },
            {
              opacity: 1, y: 0, duration: 1, ease: 'expo.out',
              delay: i * 0.08,
              scrollTrigger: { trigger: card, start: 'top 85%' },
            }
          )
        })
      }, sectionRef)
    }
    init()
    return () => ctx?.revert()
  }, [])

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{ padding: '7rem 2.5rem', background: 'var(--bg)' }}
    >
      {/* Header */}
      <div
        className="work-header"
        style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-end', marginBottom: '3rem',
          borderBottom: '0.5px solid var(--border)', paddingBottom: '2rem',
        }}
      >
        <div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            fontFamily: 'var(--font-body)', fontSize: '10px',
            color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '1rem',
          }}>
            <span style={{ width: '32px', height: '0.5px', background: 'var(--accent)', display: 'inline-block' }} />
            SELECTED WORK
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 7vw, 88px)',
            fontWeight: 700, color: 'var(--text-primary)',
            lineHeight: 0.92,
          }}>
            PROJECTS<br />
            <span style={{ color: 'var(--text-dim)', fontWeight: 300 }}>2022 — NOW</span>
          </h2>
        </div>
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: '10px',
          color: 'var(--text-secondary)', letterSpacing: '0.08em',
          textAlign: 'right',
        }}>
          40+ COMPLETED<br />
          <span style={{ color: 'var(--text-dim)' }}>PROJECTS</span>
        </div>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1px',
        background: 'var(--border)',
      }}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {/* More work CTA */}
      <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
        <a
          href="#contact"
          style={{
            fontFamily: 'var(--font-body)', fontSize: '11px',
            color: 'var(--text-secondary)', letterSpacing: '0.1em',
            textDecoration: 'none', borderBottom: '0.5px solid var(--text-dim)',
            paddingBottom: '2px', transition: 'color 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = 'var(--accent)'
            el.style.borderColor = 'var(--accent)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = 'var(--text-secondary)'
            el.style.borderColor = 'var(--text-dim)'
          }}
        >
          HAVE A PROJECT IN MIND? LET'S TALK →
        </a>
      </div>
    </section>
  )
}
