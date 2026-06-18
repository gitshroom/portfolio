'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import styles from './NicheCard.module.css'

export type NicheCardProps = {
  num: string
  niche: string
  title: string
  desc: string
  tools: { name: string; pct: number; label: string }[]
  href: string
  footerLabel: string
  accent: 'blue' | 'purple' | 'teal' | 'amber'
  icon: React.ReactNode
}

export default function NicheCard({
  num, niche, title, desc, tools, href, footerLabel, accent, icon,
}: NicheCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const handleMouseEnter = () => {
  setTimeout(() => {
    cardRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    })
  }, 150)
}

  return (
    <Link ref={cardRef} onMouseEnter={handleMouseEnter} href={href} className={`${styles.card} ${styles[accent]}`}>
      <div className={styles.face}>
        <div className={styles.top}>
          <div className={styles.iconWrap} aria-hidden="true">{icon}</div>
          <div className={styles.topRight}>
            <span className={styles.niche}>{niche}</span>
            <span className={styles.num}>{num}</span>
          </div>
        </div>
        <p className={styles.title}>{title}</p>
        <p className={styles.desc}>{desc}</p>
      </div>

      <div className={styles.drawer}>
        <div className={styles.drawerInner}>
          <p className={styles.toolsLabel}>Tools &amp; proficiency</p>
          <div className={styles.tools} aria-label="Tools and proficiency">
            {tools.map((t, i) => (
              <div key={t.name} className={styles.toolRow}>
                <span className={styles.toolName}>{t.name}</span>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{
                      '--pct': `${t.pct}%`,
                      '--delay': `${i * 0.05}s`,
                    } as React.CSSProperties}
                  />
                </div>
                <span className={styles.profLabel}>{t.label}</span>
              </div>
            ))}
          </div>
          <div className={styles.footer}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            {footerLabel}
          </div>
        </div>
      </div>
    </Link>
  )
}