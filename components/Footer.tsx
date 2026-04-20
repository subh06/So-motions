export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        padding: '2rem 2.5rem',
        borderTop: '0.5px solid var(--border)',
        background: 'var(--bg)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}
    >
      <span style={{
        fontFamily: 'var(--font-body)',
        fontSize: '10px',
        color: 'var(--text-dim)',
        letterSpacing: '0.08em',
      }}>
        © {year} SO_MOTIONS · SOUVIK · KOLKATA
      </span>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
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
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              color: 'var(--text-dim)',
              letterSpacing: '0.08em',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-dim)' }}
          >
            {link.label.toUpperCase()}
          </a>
        ))}
      </div>

      <span style={{
        fontFamily: 'var(--font-body)',
        fontSize: '10px',
        color: 'var(--text-dim)',
        letterSpacing: '0.06em',
      }}>
        BUILT WITH NEXT.JS + GSAP
      </span>
    </footer>
  )
}
