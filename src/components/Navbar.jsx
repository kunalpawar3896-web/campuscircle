import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from './AppContext'

export default function Navbar() {
  const { currentUser } = useApp()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { to: '/feed', label: 'Feed' },
    { to: '/offer', label: 'Offer Help' },
    { to: '/profile', label: 'My Profile' },
  ]

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>◎</span>
          <span>Campus<em style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>Circle</em></span>
        </Link>

        <div style={styles.links}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{ ...styles.link, ...(pathname === l.to ? styles.linkActive : {}) }}>
              {l.label}
            </Link>
          ))}
        </div>

        <Link to="/profile" style={styles.avatar}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#3C3289' }}>{currentUser.initials}</span>
        </Link>
      </div>
    </nav>
  )
}

const styles = {
  nav: { position: 'sticky', top: 0, zIndex: 100, background: 'rgba(247,244,238,0.88)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(26,24,20,0.08)', },
  inner: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 },
  logo: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 20, fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.3px' },
  logoIcon: { fontSize: 22, color: 'var(--violet)' },
  links: { display: 'flex', gap: 4 },
  link: { padding: '6px 14px', borderRadius: 99, fontSize: 14, fontWeight: 400, color: 'var(--ink-muted)', transition: 'all 0.15s' },
  linkActive: { background: 'var(--violet)', color: '#fff', fontWeight: 500 },
  avatar: { width: 36, height: 36, borderRadius: '50%', background: 'var(--violet-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
}
