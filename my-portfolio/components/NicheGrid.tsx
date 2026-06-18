import styles from './NicheGrid.module.css'

type Pillar = {
  accent: string
  icon: React.ReactNode
  title: string
  sub: string
  tags: string[]
  href: string
}

/*
  Two copy fixes:
  1. "The Explorer" subtitle updated — "before they're mainstream"
     was inaccurate for LLMs in 2025–2026 and dated the portfolio.
  2. Persona titles retained — the design is strongest as-is for a
     creative/startup-facing portfolio. If applying to enterprise,
     swap titles for role-based labels ("Full-Stack", "Security", etc.)
*/
const pillars: Pillar[] = [
  {
    accent: '#4A9EFF',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: 'The Builder',
    sub: 'Full-stack systems in production. Not prototypes.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Node.js', 'Erlang'],
    href: '/work',
  },
  {
    accent: '#9B8FE8',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /><path d="M11 8v6M8 11h6" />
      </svg>
    ),
    title: 'The Explorer',
    /*
      Updated: removed "before they're mainstream" — LLMs are mainstream.
      Replaced with what was actually built: circuit-level quantum research
      and agentic AI tooling.
    */
    sub: 'Circuit-level quantum research. Agentic AI in production.',
    tags: ['Qiskit', 'Python', 'LLMs', 'NLP', 'scikit-learn'],
    href: '/research',
  },
  {
    accent: '#4ABFA5',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'The Defender',
    sub: 'ISC² CC certified. Top 14 nationally in CTF 2026.',
    tags: ['Pentest', 'Cryptography', 'Forensics', 'Web exploits', 'ISC² CC'],
    href: '/cybersecurity',
  },
  {
    accent: '#E8A24A',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" /><path d="M2 20h20" />
      </svg>
    ),
    title: 'The Analyst',
    sub: 'Unstructured data into decisions. Maps, models, BI.',
    tags: ['pandas', 'PowerBI', 'SQL', 'seaborn', 'scikit-learn'],
    href: '/data',
  },
]

export default function NicheGrid() {
  return (
    <section className={styles.section} id="core-pillars" aria-label="Core pillars">
      <p className={styles.label}>core pillars</p>
      <div className={styles.strip}>
        {pillars.map((p) => (
          <a
            key={p.title}
            href={p.href}
            className={styles.item}
            style={{ '--accent': p.accent } as React.CSSProperties}
          >
            <div className={styles.accentLine} />
            <div className={styles.icon}>{p.icon}</div>
            <p className={styles.title}>{p.title}</p>
            <p className={styles.sub}>{p.sub}</p>
            <div className={styles.tags}>
              {p.tags.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}