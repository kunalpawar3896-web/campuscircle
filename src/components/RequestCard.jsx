import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../data/mockData'
import { useApp } from './AppContext'

export default function RequestCard({ req, delay = 0 }) {
  const navigate = useNavigate()
  const { markHelped, helpedIds, currentUser } = useApp()
  const cat = CATEGORIES.find(c => c.id === req.category) || CATEGORIES[5]
  const isOwn = req.userId === currentUser.id
  const hasHelped = helpedIds.includes(req.id)

  return (
    <div
      className="anim-fadeup"
      style={{ ...styles.card, animationDelay: `${delay}ms` }}
      onClick={() => navigate(`/request/${req.id}`)}
    >
      <div style={styles.top}>
        <span style={{ ...styles.badge, background: cat.bg, color: cat.color }}>
          {cat.icon} {cat.label}
        </span>
        <span style={styles.time}>{req.postedAt}</span>
      </div>

      <h3 style={styles.title}>{req.title}</h3>
      <p style={styles.desc}>{req.desc}</p>

      <div style={styles.footer}>
        <div style={styles.userRow}>
          <div style={{ ...styles.avatar, background: req.avatarColor, color: req.avatarText }}>
            {req.userInitials}
          </div>
          <div>
            <div style={styles.userName}>{req.userName}</div>
            <div style={styles.userMeta}>{req.year} · {req.branch}</div>
          </div>
        </div>
        <div style={styles.actions}>
          <span style={styles.responses}>{req.responses} response{req.responses !== 1 ? 's' : ''}</span>
          {!isOwn && (
            <button
              style={{ ...styles.helpBtn, ...(hasHelped ? styles.helpBtnDone : {}) }}
              onClick={e => { e.stopPropagation(); if (!hasHelped) markHelped(req.id) }}
            >
              {hasHelped ? '✓ Offered' : 'I can help'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  card: { background: '#fff', border: '1px solid rgba(26,24,20,0.07)', borderRadius: 'var(--radius-lg)', padding: '20px 22px', cursor: 'pointer', transition: 'box-shadow 0.2s, transform 0.2s', display: 'flex', flexDirection: 'column', gap: 10 },
  top: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  badge: { fontSize: 12, fontWeight: 500, padding: '4px 10px', borderRadius: 99 },
  time: { fontSize: 12, color: 'var(--ink-faint)' },
  title: { fontSize: 15, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.4 },
  desc: { fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4, flexWrap: 'wrap', gap: 8 },
  userRow: { display: 'flex', alignItems: 'center', gap: 8 },
  avatar: { width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 },
  userName: { fontSize: 13, fontWeight: 500, color: 'var(--ink)' },
  userMeta: { fontSize: 11, color: 'var(--ink-faint)' },
  actions: { display: 'flex', alignItems: 'center', gap: 10 },
  responses: { fontSize: 12, color: 'var(--ink-faint)' },
  helpBtn: { fontSize: 13, fontWeight: 500, padding: '7px 16px', borderRadius: 99, border: '1.5px solid var(--violet)', background: 'transparent', color: 'var(--violet)', transition: 'all 0.15s' },
  helpBtnDone: { border: '1.5px solid var(--green)', color: 'var(--green)', background: 'var(--green-light)' },
}
