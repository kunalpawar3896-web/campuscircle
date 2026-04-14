import React from 'react'
import { useApp } from './AppContext'

export default function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div style={{
      position: 'fixed', bottom: 28, left: '50%', transform: 'translateX(-50%)',
      background: toast.type === 'error' ? 'var(--rose)' : 'var(--ink)',
      color: '#fff', padding: '12px 24px', borderRadius: 99,
      fontSize: 14, fontWeight: 500, zIndex: 999,
      boxShadow: 'var(--shadow-lg)', animation: 'fadeUp 0.25s ease both',
      whiteSpace: 'nowrap',
    }}>
      {toast.msg}
    </div>
  )
}
