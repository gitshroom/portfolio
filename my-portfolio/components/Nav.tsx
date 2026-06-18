import styles from './Nav.module.css'

const links = ['work', 'research', 'about', 'contact']

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <span className={styles.logo}>
        ruzz<span className={styles.logoAccent}>lee</span>.dev
      </span>

      <div className={styles.links}>
        {links.map((link) => (
          <a key={link} href={`#${link}`} className={styles.link}>
            {link}
          </a>
        ))}
      </div>

      <div className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        open to work
      </div>
    </nav>
  )
}
