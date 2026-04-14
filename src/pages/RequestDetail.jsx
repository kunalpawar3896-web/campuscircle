import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../components/AppContext'
import { CATEGORIES } from '../data/mockData'

const FAKE_RESPONSES = [
  { id: 'resp1', name: 'Divya Rao', initials: 'DR', avatarColor: '#EBE8FB', avatarText: '#3C3289', branch: 'IT, 3rd Year', message: 'I have these notes! I can share the PDF right away.', time: '1h ago' },
  { id: 'resp2', name: 'Karan Bose', initials: 'KB', avatarColor: '#DDF2F4', avatarText: '#0D4650', branch: 'CSE, 4th Year', message: 'Happy to help! I attended that lecture. DM me.', time: '45m ago' },
]

export default function RequestDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { requests, markHelped, helpedIds, currentUser } = useApp()
  const req = requests.find(r => r.id === id)
  const [replyText, setReplyText] = useState('')
  const [replies, setReplies] = useState(FAKE_RESPONSES.slice(0, req?.responses || 0))

  if (!req) return (
    <div className="container" style={{ paddingTop: 60, textAlign: 'center' }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>😕</div>
      <p style={{ fontSize: 16 }}>Request not found.</p>
      <button onClick={() => navigate('/feed')} style={styles.backBtn}>← Back to feed</button>
    </div>
  )

  const cat = CATEGORIES.find(c => c.id === req.category) || CATEGORIES[5]
  const isOwn = req.userId === currentUser.id
  const hasHelped = helpedIds.includes(req.id)

  function sendReply(e) {
    e.preventDefault()
    if (!replyText.trim()) return
    setReplies(prev => [...prev, {
      id: 'r' + Date.now(), name: currentUser.name, initials: currentUser.initials,
      avatarColor: currentUser.avatarColor, avatarText: currentUser.avatarText,
      branch: `${currentUser.year} · ${currentUser.branch}`, message: replyText, time: 'Just now'
    }])
    setReplyText('')
  }

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 700 }}>
      <button onClick={() => navigate(-1)} style={styles.backBtn}>← Back</button>

      <div style={styles.card} className="anim-fadeup">
        <div style={styles.top}>
          <span style={{ ...styles.badge, background: cat.bg, color: cat.color }}>{cat.icon} {cat.label}</span>
          <span style={styles.time}>{req.postedAt}</span>
        </div>
        <h1 style={styles.title}>{req.title}</h1>
        <p style={styles.desc}>{req.desc}</p>

        <div style={styles.posterRow}>
          <div style={{ ...styles.avatar, background: req.avatarColor, color: req.avatarText }}>{req.userInitials}</div>
          <div>
            <div style={styles.posterName}>{req.userName}</div>
            <div style={styles.posterMeta}>{req.year} · {req.branch} · {req.college}</div>
          </div>
          {!isOwn && (
            <button
              style={{ ...styles.helpBtn, marginLeft: 'auto', ...(hasHelped ? styles.helpBtnDone : {}) }}
              onClick={() => { if (!hasHelped) markHelped(req.id) }}>
              {hasHelped ? '✓ You offered help' : 'I can help with this'}
            </button>
          )}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Responses ({replies.length})</h2>
        {replies.length === 0 && (
          <div style={styles.emptyReplies}>Be the first to respond!</div>
        )}
        {replies.map(r => (
          <div key={r.id} style={styles.replyCard}>
            <div style={styles.replyHeader}>
              <div style={{ ...styles.avatar, background: r.avatarColor, color: r.avatarText }}>{r.initials}</div>
              <div>
                <div style={styles.posterName}>{r.name}</div>
                <div style={styles.posterMeta}>{r.branch}</div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--ink-faint)' }}>{r.time}</span>
            </div>
            <p style={styles.replyMsg}>{r.message}</p>
          </div>
        ))}
      </div>

      {!isOwn && (
        <div style={styles.replyBox}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Leave a response</h3>
          <form onSubmit={sendReply} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <textarea
              style={styles.replyInput}
              placeholder="Write how you can help..."
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              rows={3}
            />
            <button type="submit" style={styles.submitBtn}>Send response →</button>
          </form>
        </div>
      )}
    </div>
  )
}

const styles = {
  backBtn: { background: 'none', border: 'none', color: 'var(--ink-muted)', fontSize: 14, cursor: 'pointer', marginBottom: 20, padding: '6px 0' },
  card: { background: '#fff', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-lg)', padding: '24px 26px', marginBottom: 24 },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  badge: { fontSize: 12, fontWeight: 500, padding: '4px 12px', borderRadius: 99 },
  time: { fontSize: 12, color: 'var(--ink-faint)' },
  title: { fontSize: 22, fontWeight: 600, color: 'var(--ink)', marginBottom: 10, lineHeight: 1.3 },
  desc: { fontSize: 15, color: 'var(--ink-muted)', lineHeight: 1.7, marginBottom: 20 },
  posterRow: { display: 'flex', alignItems: 'center', gap: 12, paddingTop: 16, borderTop: '1px solid rgba(26,24,20,0.07)', flexWrap: 'wrap' },
  avatar: { width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0 },
  posterName: { fontSize: 14, fontWeight: 500, color: 'var(--ink)' },
  posterMeta: { fontSize: 12, color: 'var(--ink-faint)' },
  helpBtn: { fontSize: 13, fontWeight: 500, padding: '9px 18px', borderRadius: 99, border: '1.5px solid var(--violet)', background: 'transparent', color: 'var(--violet)', cursor: 'pointer' },
  helpBtnDone: { border: '1.5px solid var(--green)', color: 'var(--green)', background: 'var(--green-light)' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: 600, color: 'var(--ink)', marginBottom: 14 },
  emptyReplies: { fontSize: 14, color: 'var(--ink-faint)', padding: '20px 0', textAlign: 'center' },
  replyCard: { background: '#fff', border: '1px solid rgba(26,24,20,0.07)', borderRadius: 'var(--radius-md)', padding: '16px 18px', marginBottom: 12 },
  replyHeader: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 },
  replyMsg: { fontSize: 14, color: 'var(--ink-muted)', lineHeight: 1.6 },
  replyBox: { background: '#fff', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-lg)', padding: '20px 22px' },
  replyInput: { width: '100%', padding: '11px 14px', border: '1px solid rgba(26,24,20,0.14)', borderRadius: 'var(--radius-sm)', fontSize: 14, resize: 'vertical', fontFamily: 'var(--font-body)', background: 'var(--cream)', color: 'var(--ink)', outline: 'none' },
  submitBtn: { alignSelf: 'flex-end', background: 'var(--violet)', color: '#fff', border: 'none', padding: '11px 22px', borderRadius: 99, fontSize: 14, fontWeight: 500, cursor: 'pointer' },
}
