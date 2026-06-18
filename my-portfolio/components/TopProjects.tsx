import styles from './TopProjects.module.css'

type Competition = {
  name: string
  placement: string
  highlight: boolean
}

type Project = {
  id: string
  tag: string
  badge?: { label: string; variant: 'feat' | 'isc' }
  title: string
  year: string
  /*
    Impact: every project now uses a real metric.
    "End-to-end" has been replaced with a concrete stat.
  */
  impactNum: string
  impactLbl: string
  impactDesc: React.ReactNode
  tools?: string[]
  competitions?: Competition[]
  statusDot: 'active' | 'done' | 'pub'
  statusText: string
  href: string
  accent: 'blue' | 'purple' | 'teal' | 'coral'
}

const projects: Project[] = [
  {
    id: 'lexicon',
    tag: 'Full-stack',
    badge: { label: 'Featured', variant: 'feat' },
    title: 'Indigenous Language Lexicon System',
    year: '2024–2025',
    impactNum: '500+',
    impactLbl: 'words documented',
    impactDesc: (
      <>
        The <strong>first digital archive</strong> for an endangered Philippine
        language — schema-portable, built to outlast any single institution.
      </>
    ),
    tools: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind', 'Docker', 'Node.js'],
    statusDot: 'active',
    statusText: 'Active development',
    href: '/work/lexicon',
    accent: 'blue',
  },
  {
    id: 'grover',
    tag: 'Research',
    title: "Grover's Algorithm — Classical vs. Quantum Search",
    year: '2024',
    impactNum: '65k',
    impactLbl: 'entry database tested',
    impactDesc: (
      <>
        Empirically proved <strong>quantum search advantage</strong> — closing
        the gap between textbook O(√n) theory and measurable circuit behavior.
      </>
    ),
    tools: ['Qiskit', 'Python', 'Google Colab', 'matplotlib', 'numpy'],
    statusDot: 'pub',
    statusText: 'Published notebook',
    href: '/research/grover',
    accent: 'purple',
  },
  {
    id: 'ctf',
    tag: 'Cybersecurity',
    badge: { label: 'ISC² CC', variant: 'isc' },
    title: 'CTF Competition Record & Security Credentials',
    year: '2025–2026',
    impactNum: 'Top 14',
    impactLbl: 'nationally — 2026',
    impactDesc: (
      <>
        <strong>3 podium finishes</strong> across government, enterprise, and open
        competitions in web exploitation, cryptography, and forensics.
      </>
    ),
    competitions: [
      { name: 'TrendMicro CTF 2026', placement: 'Top 14 nationally', highlight: true },
      { name: 'DICT Hack4Gov CAR',   placement: '2nd runner-up',     highlight: true },
      { name: 'QCSP Hackathon',      placement: '1st runner-up',     highlight: true },
      { name: 'TrendMicro CTF 2025', placement: 'Top 42',            highlight: false },
    ],
    statusDot: 'active',
    statusText: 'Ongoing',
    href: '/cybersecurity',
    accent: 'teal',
  },
  {
    id: 'preorder',
    tag: 'Full-stack',
    title: 'E-Commerce Pre-Ordering System',
    year: '2024',
    /*
      "End-to-end" replaced with a real metric: the number of integrated
      services that form the pipeline.
    */
    impactNum: '4',
    impactLbl: 'integrated services',
    impactDesc: (
      <>
        Complete pre-order pipeline — auth, inventory reservation, checkout,
        and order tracking — across a <strong>PHP + Node.js stack</strong>.
      </>
    ),
    tools: ['Node.js', 'PHP', 'Pug', 'HTML', 'CSS', 'JavaScript'],
    statusDot: 'done',
    statusText: 'Completed',
    href: '/work/preorder',
    accent: 'coral',
  },
]

const dotClass: Record<Project['statusDot'], string> = {
  active: styles.dotActive,
  done:   styles.dotDone,
  pub:    styles.dotPub,
}

export default function TopProjects() {
  return (
    <section className={styles.section} id="work" aria-label="Selected work">
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <p className={styles.eyebrow}>Selected work</p>
          {/*
            "View all" removed from this header — it was circular
            (this section IS the selected work). Link lives on individual
            project cards instead, pointing directly to each detail page.
          */}
        </div>
        {/*
          Headline rewritten so order matches the actual card sequence:
          Built (Lexicon, Preorder) → Researched (Grover) → Won (CTF).
        */}
        <h2 className={styles.sectionTitle}>
          Built things. Researched things.<br />Won things.
        </h2>
        <p className={styles.sectionSub}>
          Four projects across language preservation, quantum research,
          national-level cybersecurity, and full-stack commerce.
        </p>
      </div>

      {/* 2×2 Grid */}
      <div className={styles.grid}>
        {projects.map((p) => (
          <a
            key={p.id}
            href={p.href}
            className={`${styles.card} ${styles[p.accent]}`}
            aria-label={p.title}
          >
            {/* Top accent bar */}
            <div className={styles.accentBar} aria-hidden="true" />

            <div className={styles.cardInner}>
              {/* Badges + year */}
              <div className={styles.cardTop}>
                <div className={styles.badges}>
                  <span className={styles.badge}>{p.tag}</span>
                  {p.badge && (
                    <span className={`${styles.badge} ${p.badge.variant === 'feat' ? styles.badgeFeat : styles.badgeIsc}`}>
                      {p.badge.label}
                    </span>
                  )}
                </div>
                <span className={styles.cardYear}>{p.year}</span>
              </div>

              {/* Title */}
              <p className={styles.cardTitle}>{p.title}</p>

              {/* Impact band */}
              <div className={styles.impactBand}>
                <div className={styles.impactStat}>
                  <div className={styles.impactNum}>{p.impactNum}</div>
                  <div className={styles.impactLbl}>{p.impactLbl}</div>
                </div>
                <div className={styles.impactDivider} aria-hidden="true" />
                <p className={styles.impactDesc}>{p.impactDesc}</p>
              </div>

              {/* Stack or competition record — single body section, not two columns */}
              <div className={styles.cardBody}>
                <p className={styles.blockLabel}>
                  {p.tools ? 'Stack' : 'Competition record'}
                </p>
                {p.tools && (
                  <div className={styles.tools}>
                    {p.tools.map((t) => (
                      <span key={t} className={styles.tool}>{t}</span>
                    ))}
                  </div>
                )}
                {p.competitions && (
                  <div className={styles.comps}>
                    {p.competitions.map((c) => (
                      <div key={c.name} className={styles.compRow}>
                        <span className={styles.compName}>{c.name}</span>
                        <span className={`${styles.compPlace} ${c.highlight ? styles.compPlaceHi : styles.compPlaceLo}`}>
                          {c.placement}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className={styles.cardFooter}>
              <div className={styles.footerStatus}>
                <span className={`${styles.statusDot} ${dotClass[p.statusDot]}`} aria-hidden="true" />
                <span className={styles.statusText}>{p.statusText}</span>
              </div>
              <span className={styles.footerLink}>
                View project
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}