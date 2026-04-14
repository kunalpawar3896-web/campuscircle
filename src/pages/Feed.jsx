import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../components/AppContext'
import RequestCard from '../components/RequestCard'
import { CATEGORIES } from '../data/mockData'

export default function Feed() {
  const { requests } = useApp()
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const { addRequest } = useApp()

  const [form, setForm] = useState({ title: '', desc: '', category: 'notes' })

  const filtered = requests.filter(r => {
    const matchCat = activeCategory === 'all' || r.category === activeCategory
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.desc.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  function handlePost(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    addRequest(form)
    setForm({ title: '', desc: '', category: 'notes' })
    setShowForm(false)
  }

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.pageTitle}>Campus Feed</h1>
          <p style={styles.pageSub}>Help requests from your VJTI community</p>
        </div>
        <button style={styles.postBtn} onClick={() => setShowForm(v => !v)}>
          {showForm ? '✕ Cancel' : '+ Post request'}
        </button>
      </div>

      {showForm && (
        <div style={styles.formCard} className="anim-fadeup">
          <h3 style={styles.formTitle}>What do you need?</h3>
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
            <input
              style={styles.input}
              placeholder="Title — brief summary of what you need"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              required
            />
            <textarea
              style={{ ...styles.input, ...styles.textarea }}
              placeholder="More details (optional)"
              value={form.desc}
              onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
              rows={3}
            />
            <button type="submit" style={styles.submitBtn}>Post request →</button>
          </form>
        </div>
      )}

      <div style={styles.filters}>
        <input
          style={styles.search}
          placeholder="Search requests..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div style={styles.catFilters}>
          <button style={{ ...styles.filter, ...(activeCategory === 'all' ? styles.filterActive : {}) }} onClick={() => setActiveCategory('all')}>All</button>
          {CATEGORIES.map(c => (
            <button key={c.id}
              style={{ ...styles.filter, ...(activeCategory === c.id ? { background: c.bg, color: c.color, borderColor: c.color, fontWeight: 500 } : {}) }}
              onClick={() => setActiveCategory(c.id)}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.count}>{filtered.length} request{filtered.length !== 1 ? 's' : ''}</div>

      <div style={styles.grid}>
        {filtered.map((req, i) => <RequestCard key={req.id} req={req} delay={i * 40} />)}
        {filtered.length === 0 && (
          <div style={styles.empty}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 15, fontWeight: 500 }}>No requests found</div>
            <div style={{ fontSize: 13, color: 'var(--ink-faint)', marginTop: 4 }}>Try a different filter or post your own</div>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 12 },
  pageTitle: { fontSize: 32, fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--ink)', letterSpacing: '-0.5px' },
  pageSub: { fontSize: 14, color: 'var(--ink-muted)', marginTop: 4 },
  postBtn: { background: 'var(--violet)', color: '#fff', border: 'none', padding: '11px 22px', borderRadius: 99, fontSize: 14, fontWeight: 500 },
  formCard: { background: '#fff', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-lg)', padding: '24px 26px', marginBottom: 24 },
  formTitle: { fontSize: 16, fontWeight: 600, marginBottom: 16 },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  catRow: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  catBtn: { fontSize: 13, padding: '6px 14px', borderRadius: 99, border: '1.5px solid rgba(26,24,20,0.14)', background: 'transparent', color: 'var(--ink-muted)', cursor: 'pointer', transition: 'all 0.15s' },
  input: { width: '100%', padding: '11px 15px', border: '1px solid rgba(26,24,20,0.14)', borderRadius: 'var(--radius-sm)', fontSize: 14, outline: 'none', background: 'var(--cream)', color: 'var(--ink)' },
  textarea: { resize: 'vertical', fontFamily: 'var(--font-body)' },
  submitBtn: { alignSelf: 'flex-end', background: 'var(--violet)', color: '#fff', border: 'none', padding: '11px 24px', borderRadius: 99, fontSize: 14, fontWeight: 500 },
  filters: { marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 12 },
  search: { width: '100%', padding: '11px 16px', border: '1px solid rgba(26,24,20,0.12)', borderRadius: 99, fontSize: 14, background: '#fff', outline: 'none', color: 'var(--ink)' },
  catFilters: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  filter: { fontSize: 13, padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(26,24,20,0.12)', background: '#fff', color: 'var(--ink-muted)', cursor: 'pointer', transition: 'all 0.15s' },
  filterActive: { background: 'var(--violet)', color: '#fff', borderColor: 'var(--violet)', fontWeight: 500 },
  count: { fontSize: 13, color: 'var(--ink-faint)', marginBottom: 16 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 },
  empty: { gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: 'var(--ink-muted)' },
}
