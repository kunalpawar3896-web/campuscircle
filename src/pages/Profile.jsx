import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../components/AppContext'
import { CATEGORIES } from '../data/mockData'

export default function Profile() {
  const { currentUser, requests } = useApp()
  const myRequests = requests.filter(r => r.userId === currentUser.id)

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <h1 style={styles.pageTitle}>My Profile</h1>

      <div style={styles.profileCard} className="anim-fadeup">
        <div style={styles.avatarLg}>
          <span style={{ fontSize: 26, fontWeight: 600, color: '#3C3289' }}>{currentUser.initials}</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={styles.name}>{currentUser.name}</div>
          <div style={styles.meta}>{currentUser.year} · {currentUser.branch} · {currentUser.college}</div>
          <div style={styles.skills}>
            {currentUser.skills.map(s => (
              <span key={s} style={styles.skillTag}>{s}</span>
            ))}
          </div>
        </div>
        <div style={styles.trustBadge}>
          <div style={styles.trustScore}>{currentUser.trustScore}★</div>
          <div style={styles.trustLabel}>Trust score</div>
        </div>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <div style={styles.statNum}>{myRequests.length}</div>
          <div style={styles.statLabel}>Requests posted</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNum}>{currentUser.helped}</div>
          <div style={styles.statLabel}>People helped</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNum}>{currentUser.trustScore}</div>
          <div style={styles.statLabel}>Trust score</div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>My Requests</h2>
          <Link to="/feed" style={styles.seeAll}>Post new +</Link>
        </div>
        {myRequests.length === 0 ? (
          <div style={styles.empty}>
            <p style={{ fontSize: 14, color: 'var(--ink-faint)' }}>You haven't posted any requests yet.</p>
            <Link to="/feed" style={styles.ctaBtn}>Post your first request →</Link>
          </div>
        ) : (
          <div style={styles.reqList}>
            {myRequests.map(req => {
              const cat = CATEGORIES.find(c => c.id === req.category) || CATEGORIES[5]
              return (
                <Link key={req.id} to={`/request/${req.id}`} style={styles.reqRow}>
                  <span style={{ ...styles.badge, background: cat.bg, color: cat.color }}>{cat.icon} {cat.label}</span>
                  <span style={styles.reqTitle}>{req.title}</span>
                  <span style={styles.reqMeta}>{req.responses} responses</span>
                  <span style={styles.reqTime}>{req.postedAt}</span>
                </Link>
              )
            })}
          </div>
        )}
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>About CampusCircle</h2>
        <div style={styles.aboutCard}>
          <p style={styles.aboutText}>CampusCircle is a hyperlocal peer-help platform built for college communities. Post requests for notes, rides, skill sessions, borrowed items, or mentorship — and connect with trusted campus peers who can help.</p>
          <p style={styles.aboutText}>Built as a Design Thinking & Innovation project at VJTI Mumbai.</p>
          <div style={styles.aboutTags}>
            <span style={styles.aboutTag}>#DesignThinking</span>
            <span style={styles.aboutTag}>#SocialImpact</span>
            <span style={styles.aboutTag}>#CampusCommunity</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  pageTitle: { fontSize: 32, fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--ink)', letterSpacing: '-0.5px', marginBottom: 24 },
  profileCard: { background: '#fff', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-lg)', padding: '24px 26px', display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 20, flexWrap: 'wrap' },
  avatarLg: { width: 64, height: 64, borderRadius: '50%', background: 'var(--violet-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  name: { fontSize: 20, fontWeight: 600, color: 'var(--ink)', marginBottom: 4 },
  meta: { fontSize: 13, color: 'var(--ink-muted)', marginBottom: 10 },
  skills: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  skillTag: { fontSize: 12, padding: '4px 10px', borderRadius: 99, background: 'var(--violet-light)', color: 'var(--violet)', fontWeight: 500 },
  trustBadge: { textAlign: 'center', background: 'var(--green-light)', borderRadius: 'var(--radius-md)', padding: '14px 20px', flexShrink: 0 },
  trustScore: { fontSize: 24, fontWeight: 700, color: 'var(--green)' },
  trustLabel: { fontSize: 11, color: 'var(--green)', marginTop: 2 },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 32 },
  statCard: { background: 'var(--cream-dark)', borderRadius: 'var(--radius-md)', padding: '18px 20px' },
  statNum: { fontSize: 28, fontWeight: 600, color: 'var(--ink)', fontFamily: 'var(--font-display)' },
  statLabel: { fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 },
  section: { marginBottom: 32 },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: 600, color: 'var(--ink)' },
  seeAll: { fontSize: 13, color: 'var(--violet)', fontWeight: 500 },
  empty: { textAlign: 'center', padding: '32px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 },
  ctaBtn: { display: 'inline-block', background: 'var(--violet)', color: '#fff', padding: '10px 22px', borderRadius: 99, fontSize: 14, fontWeight: 500 },
  reqList: { display: 'flex', flexDirection: 'column', gap: 8 },
  reqRow: { display: 'flex', alignItems: 'center', gap: 12, background: '#fff', border: '1px solid rgba(26,24,20,0.07)', borderRadius: 'var(--radius-sm)', padding: '12px 16px', flexWrap: 'wrap' },
  badge: { fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 99, flexShrink: 0 },
  reqTitle: { fontSize: 14, fontWeight: 500, color: 'var(--ink)', flex: 1, minWidth: 120 },
  reqMeta: { fontSize: 12, color: 'var(--ink-muted)' },
  reqTime: { fontSize: 12, color: 'var(--ink-faint)' },
  aboutCard: { background: '#fff', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-md)', padding: '20px 22px' },
  aboutText: { fontSize: 14, color: 'var(--ink-muted)', lineHeight: 1.7, marginBottom: 10 },
  aboutTags: { display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 },
  aboutTag: { fontSize: 12, color: 'var(--violet)', fontWeight: 500 },
}
