import React, { useState } from 'react'
import { useApp } from '../components/AppContext'
import { CATEGORIES } from '../data/mockData'

export default function OfferHelp() {
  const { offers, addOffer } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', desc: '', category: 'notes' })

  function handlePost(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    addOffer(form)
    setForm({ title: '', desc: '', category: 'notes' })
    setShowForm(false)
  }

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.pageTitle}>Offer Help</h1>
          <p style={styles.pageSub}>List what you can offer to your campus community</p>
        </div>
        <button style={styles.postBtn} onClick={() => setShowForm(v => !v)}>
          {showForm ? '✕ Cancel' : '+ Add an offer'}
        </button>
      </div>

      {showForm && (
        <div style={styles.formCard} className="anim-fadeup">
          <h3 style={styles.formTitle}>What can you help with?</h3>
          <form onSubmit={handlePost} style={styles.form}>
            <div style={styles.catRow}>
              {CATEGORIES.map(c => (
                <button type="button" key={c.id}
                  style={{ ...styles.catBtn, ...(form.category === c.id ? { background: c.bg, color: c.color, borderColor: c.color } : {}) }}
                  onClick={() => setForm(f => ({ ...f, category: c.id }))}>
                  {c.icon} {c.label}
                </button>
              ))}
            </div>
            <input style={styles.input} placeholder="Title — e.g. Share DSA notes, Offer Figma tutoring"
              value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
            <textarea style={{ ...styles.input, ...styles.textarea }}
              placeholder="Describe what you're offering and any conditions"
              value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} rows={3} />
            <button type="submit" style={styles.submitBtn}>Post offer →</button>
          </form>
        </div>
      )}

      <div style={styles.catSections}>
        {CATEGORIES.map(cat => {
          const catOffers = offers.filter(o => o.category === cat.id)
          if (catOffers.length === 0) return null
          return (
            <div key={cat.id} style={styles.catSection}>
              <div style={styles.catHeader}>
                <span style={{ ...styles.catBadge, background: cat.bg, color: cat.color }}>{cat.icon} {cat.label}</span>
                <span style={styles.catCount}>{catOffers.length} offer{catOffers.length !== 1 ? 's' : ''}</span>
              </div>
              <div style={styles.offerGrid}>
                {catOffers.map((o, i) => (
                  <div key={o.id} style={styles.offerCard} className="anim-fadeup">
                    <div style={styles.offerTop}>
                      <div style={styles.offerTitle}>{o.title}</div>
                      <span style={styles.offerTime}>{o.postedAt}</span>
                    </div>
                    <p style={styles.offerDesc}>{o.desc}</p>
                    <div style={styles.offerFooter}>
                      <div style={styles.userRow}>
                        <div style={{ ...styles.avatar, background: o.avatarColor, color: o.avatarText }}>{o.userInitials}</div>
                        <span style={styles.offerName}>{o.userName}</span>
                      </div>
                      <button style={styles.contactBtn}>Contact</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {offers.length === 0 && (
        <div style={styles.empty}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🙌</div>
          <div style={{ fontSize: 15, fontWeight: 500 }}>No offers yet</div>
          <div style={{ fontSize: 13, color: 'var(--ink-faint)', marginTop: 4 }}>Be the first to offer help to your community!</div>
        </div>
      )}
    </div>
  )
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 12 },
  pageTitle: { fontSize: 32, fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--ink)', letterSpacing: '-0.5px' },
  pageSub: { fontSize: 14, color: 'var(--ink-muted)', marginTop: 4 },
  postBtn: { background: 'var(--violet)', color: '#fff', border: 'none', padding: '11px 22px', borderRadius: 99, fontSize: 14, fontWeight: 500, cursor: 'pointer' },
  formCard: { background: '#fff', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-lg)', padding: '24px 26px', marginBottom: 28 },
  formTitle: { fontSize: 16, fontWeight: 600, marginBottom: 16 },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  catRow: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  catBtn: { fontSize: 13, padding: '6px 14px', borderRadius: 99, border: '1.5px solid rgba(26,24,20,0.14)', background: 'transparent', color: 'var(--ink-muted)', cursor: 'pointer', transition: 'all 0.15s' },
  input: { width: '100%', padding: '11px 15px', border: '1px solid rgba(26,24,20,0.14)', borderRadius: 'var(--radius-sm)', fontSize: 14, outline: 'none', background: 'var(--cream)', color: 'var(--ink)' },
  textarea: { resize: 'vertical', fontFamily: 'var(--font-body)' },
  submitBtn: { alignSelf: 'flex-end', background: 'var(--violet)', color: '#fff', border: 'none', padding: '11px 24px', borderRadius: 99, fontSize: 14, fontWeight: 500, cursor: 'pointer' },
  catSections: { display: 'flex', flexDirection: 'column', gap: 32 },
  catSection: {},
  catHeader: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 },
  catBadge: { fontSize: 13, fontWeight: 500, padding: '5px 12px', borderRadius: 99 },
  catCount: { fontSize: 13, color: 'var(--ink-faint)' },
  offerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 },
  offerCard: { background: '#fff', border: '1px solid rgba(26,24,20,0.07)', borderRadius: 'var(--radius-md)', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8 },
  offerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  offerTitle: { fontSize: 14, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.35 },
  offerTime: { fontSize: 11, color: 'var(--ink-faint)', flexShrink: 0 },
  offerDesc: { fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.6 },
  offerFooter: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  userRow: { display: 'flex', alignItems: 'center', gap: 8 },
  avatar: { width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 },
  offerName: { fontSize: 13, color: 'var(--ink-muted)' },
  contactBtn: { fontSize: 12, fontWeight: 500, padding: '6px 14px', borderRadius: 99, border: '1.5px solid var(--violet)', background: 'transparent', color: 'var(--violet)', cursor: 'pointer' },
  empty: { textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' },
}
