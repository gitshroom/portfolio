import styles from './Hero.module.css'

const credentials = [
  { icon: '🛡️', label: 'ISC² CC certified',    highlight: true  },
  { icon: '🏆', label: 'Top 14 nationally — CTF 2026', highlight: true  },
  { icon: '⚛️',  label: 'Quantum + AI research', highlight: false },
]

export default function Hero() {
  return (
    <section className={styles.hero} id="about" aria-label="Introduction">
      {/* Role label — replaces the vague "whoami" prompt */}
      <p className={styles.role}>Full-Stack Engineer · Security Researcher</p>

      <h1 className={styles.name}>
        Ruzzlee<span className={styles.nameAccent}> Salon.</span>
      </h1>

      {/* Credentials at a readable but subordinate size */}
      <div className={styles.creds}>
        {credentials.map(({ icon, label, highlight }) => (
          <span
            key={label}
            className={`${styles.cred} ${highlight ? styles.credHi : ''}`}
          >
            <span aria-hidden="true">{icon}</span>
            {label}
          </span>
        ))}
      </div>

      <p className={styles.desc}>
        CS graduate building{' '}
        <strong className={styles.descStrong}>
          secure systems and intelligent tools
        </strong>{' '}
        — from full-stack web apps and quantum search algorithms to nationally
        ranked CTF competition.
      </p>

      <div className={styles.actions}>
        {/* CV download is the primary recruiter action */}
        <a href="/ruzzlee-salon-cv.pdf" className={styles.ctaPrimary} download>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          Download CV
        </a>
        <a href="#work" className={styles.ctaSecondary}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
          See my work
        </a>
      </div>
    </section>
  )
}