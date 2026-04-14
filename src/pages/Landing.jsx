import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <div className="container" style={styles.heroInner}>
          <div style={styles.pill}>🎓 Built for college communities</div>
          <h1 style={styles.headline}>
            Your campus,<br />
            <em style={styles.italic}>your circle.</em>
          </h1>
          <p style={styles.sub}>
            Ask for notes, share a ride, learn a skill, find a mentor — all within your trusted college community.
          </p>
          <div style={styles.cta}>
            <Link to="/feed" style={styles.btnPrimary}>Explore the feed →</Link>
            <Link to="/feed" style={styles.btnSecondary}>Post a request</Link>
          </div>
        </div>
        <div style={styles.floatCards}>
          {FLOAT_CARDS.map((c, i) => (
            <div key={i} style={{ ...styles.floatCard, ...c.style }}>{c.content}</div>
          ))}
        </div>
      </div>

      <div className="container">
        <div style={styles.statsRow}>
          {STATS.map((s, i) => (
            <div key={i} style={styles.statItem}>
              <div style={styles.statNum}>{s.num}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={styles.howSection}>
          <h2 style={styles.sectionTitle}>How it works</h2>
          <div style={styles.steps}>
            {STEPS.map((s, i) => (
              <div key={i} style={styles.step}>
                <div style={styles.stepNum}>{i + 1}</div>
                <div>
                  <div style={styles.stepTitle}>{s.title}</div>
                  <div style={styles.stepDesc}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.categoriesSection}>
          <h2 style={styles.sectionTitle}>What you can ask for</h2>
          <div style={styles.catGrid}>
            {CATS.map((c, i) => (
              <div key={i} style={{ ...styles.catCard, background: c.bg }}>
                <span style={styles.catIcon}>{c.icon}</span>
                <span style={{ ...styles.catLabel, color: c.color }}>{c.label}</span>
                <span style={styles.catDesc}>{c.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.finalCta}>
          <h2 style={styles.finalCtaTitle}>Ready to ask or offer help?</h2>
          <p style={styles.finalCtaSub}>Join your campus community today.</p>
          <Link to="/feed" style={styles.btnPrimary}>Get started →</Link>
        </div>
      </div>
    </div>
  )
}

const FLOAT_CARDS = [
  { content: <><span style={{fontSize:12,background:'#D8EDDF',color:'#1A4731',padding:'3px 8px',borderRadius:99,fontWeight:500}}>🚗 Ride</span><div style={{fontSize:13,fontWeight:500,marginTop:6,color:'#1A1814'}}>Ride to Dadar, 6pm today</div><div style={{fontSize:11,color:'#6B6760',marginTop:2}}>PS · Mechanical 2nd yr</div></>, style: { top: '10%', right: '5%', animationDelay: '0.1s' } },
  { content: <><span style={{fontSize:12,background:'#EBE8FB',color:'#3C3289',padding:'3px 8px',borderRadius:99,fontWeight:500}}>📝 Notes</span><div style={{fontSize:13,fontWeight:500,marginTop:6,color:'#1A1814'}}>CN lecture 4 notes</div><div style={{fontSize:11,color:'#6B6760',marginTop:2}}>AM · IT 3rd yr · 2 responses</div></>, style: { top: '38%', right: '2%', animationDelay: '0.25s' } },
  { content: <><span style={{fontSize:12,background:'#FDF0E0',color:'#7A4A18',padding:'3px 8px',borderRadius:99,fontWeight:500}}>🎓 Skill</span><div style={{fontSize:13,fontWeight:500,marginTop:6,color:'#1A1814'}}>Help with React hooks</div><div style={{fontSize:11,color:'#6B6760',marginTop:2}}>NJ · CSE 2nd yr</div></>, style: { top: '65%', right: '7%', animationDelay: '0.4s' } },
]

const STATS = [
  { num: '48+', label: 'Students helped' },
  { num: '120+', label: 'Requests fulfilled' },
  { num: '4.8★', label: 'Average trust score' },
  { num: '1 college', label: 'VJTI Mumbai' },
]

const STEPS = [
  { title: 'Post your request', desc: 'Describe what you need — notes, a ride, a skill session, or anything else.' },
  { title: 'Get matched', desc: 'Campus peers who can help respond directly to your request.' },
  { title: 'Connect & exchange', desc: 'Meet up, exchange help, and build your trust score.' },
]

const CATS = [
  { icon: '📝', label: 'Notes', desc: 'Missed a lecture? Get notes from classmates.', bg: '#EBE8FB', color: '#3C3289' },
  { icon: '🚗', label: 'Ride', desc: 'Share commutes and split travel costs.', bg: '#D8EDDF', color: '#1A4731' },
  { icon: '🎓', label: 'Skill', desc: 'Learn from peers — coding, design, music.', bg: '#FDF0E0', color: '#7A4A18' },
  { icon: '📦', label: 'Borrow', desc: 'Borrow calculators, books, lab equipment.', bg: '#DDF2F4', color: '#0D4650' },
  { icon: '🤝', label: 'Mentor', desc: 'Get guidance from seniors on placements & life.', bg: '#FCEAEA', color: '#7A2A2D' },
  { icon: '💬', label: 'Other', desc: 'Anything else your campus community can help with.', bg: '#EDE8DF', color: '#4A4844' },
]

const styles = {
  page: { minHeight: '100vh' },
  hero: { background: 'var(--cream)', borderBottom: '1px solid rgba(26,24,20,0.08)', padding: '80px 0 60px', position: 'relative', overflow: 'hidden', minHeight: 480 },
  heroInner: { position: 'relative', zIndex: 2, maxWidth: 540 },
  pill: { display: 'inline-block', background: 'var(--violet-light)', color: 'var(--violet)', fontSize: 13, fontWeight: 500, padding: '6px 14px', borderRadius: 99, marginBottom: 24 },
  headline: { fontSize: 'clamp(40px, 6vw, 64px)', fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--ink)', lineHeight: 1.1, marginBottom: 20, letterSpacing: '-1px' },
  italic: { fontStyle: 'italic', color: 'var(--violet)' },
  sub: { fontSize: 18, color: 'var(--ink-muted)', lineHeight: 1.65, marginBottom: 36, maxWidth: 440 },
  cta: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  btnPrimary: { display: 'inline-block', background: 'var(--violet)', color: '#fff', padding: '13px 28px', borderRadius: 99, fontSize: 15, fontWeight: 500, transition: 'all 0.15s' },
  btnSecondary: { display: 'inline-block', background: 'transparent', color: 'var(--ink)', padding: '13px 28px', borderRadius: 99, fontSize: 15, fontWeight: 500, border: '1.5px solid rgba(26,24,20,0.18)', transition: 'all 0.15s' },
  floatCards: { position: 'absolute', right: 0, top: 0, bottom: 0, width: '42%', pointerEvents: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  floatCard: { position: 'absolute', background: '#fff', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-md)', padding: '14px 16px', width: 230, boxShadow: 'var(--shadow-md)', animation: 'fadeUp 0.5s ease both' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 1, background: 'rgba(26,24,20,0.08)', border: '1px solid rgba(26,24,20,0.08)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', margin: '48px 0' },
  statItem: { background: '#fff', padding: '28px 24px', textAlign: 'center' },
  statNum: { fontSize: 32, fontWeight: 600, color: 'var(--violet)', fontFamily: 'var(--font-display)', letterSpacing: '-1px' },
  statLabel: { fontSize: 13, color: 'var(--ink-muted)', marginTop: 4 },
  howSection: { marginBottom: 64 },
  sectionTitle: { fontSize: 28, fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--ink)', marginBottom: 32, letterSpacing: '-0.5px' },
  steps: { display: 'flex', flexDirection: 'column', gap: 20 },
  step: { display: 'flex', gap: 20, alignItems: 'flex-start', padding: '20px 24px', background: '#fff', borderRadius: 'var(--radius-md)', border: '1px solid rgba(26,24,20,0.07)' },
  stepNum: { width: 36, height: 36, borderRadius: '50%', background: 'var(--violet)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, flexShrink: 0 },
  stepTitle: { fontSize: 15, fontWeight: 600, color: 'var(--ink)', marginBottom: 4 },
  stepDesc: { fontSize: 14, color: 'var(--ink-muted)', lineHeight: 1.5 },
  categoriesSection: { marginBottom: 64 },
  catGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14 },
  catCard: { borderRadius: 'var(--radius-md)', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 6 },
  catIcon: { fontSize: 26 },
  catLabel: { fontSize: 15, fontWeight: 600 },
  catDesc: { fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 },
  finalCta: { background: 'var(--ink)', borderRadius: 'var(--radius-xl)', padding: '56px 48px', textAlign: 'center', marginBottom: 64 },
  finalCtaTitle: { fontSize: 32, fontFamily: 'var(--font-display)', color: '#fff', marginBottom: 12 },
  finalCtaSub: { fontSize: 16, color: 'rgba(255,255,255,0.6)', marginBottom: 28 },
}
