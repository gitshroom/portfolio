import styles from './Footer.module.css'

const links = [
  { label: 'GitHub',   href: 'https://github.com/ruzzlee'   },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ruzzlee' },
  { label: 'Email',    href: 'mailto:hello@ruzzlee.dev'     },
]

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <span className={styles.copy}>© 2026 ruzzlee salon</span>
      <nav className={styles.links} aria-label="Social links">
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className={styles.link}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </footer>
  )
}
