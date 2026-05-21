import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import './EmailModal.css'

// Replace with your Formspree / Zapier webhook URL to enable Substack automation
const WEBHOOK_URL = ''

export default function EmailModal({ onClose }) {
  const [email, setEmail]     = useState('')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const navigateTo = useTransitionNavigate()

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  const validate = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate(email)) { setError('Please enter a valid email address.'); return }

    setLoading(true)

    // Save locally
    const existing = JSON.parse(localStorage.getItem('da_brief_leads') || '[]')
    existing.push({ email, ts: new Date().toISOString() })
    localStorage.setItem('da_brief_leads', JSON.stringify(existing))

    // Fire to webhook if configured (Formspree / Zapier → Substack)
    if (WEBHOOK_URL) {
      try {
        await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        })
      } catch (_) { /* non-blocking — local save already done */ }
    }

    setLoading(false)
    onClose()
    navigateTo('/brief')
  }

  return createPortal(
    <div className="em__overlay" onClick={onClose}>
      <div className="em__box" onClick={(e) => e.stopPropagation()}>

        {/* Document preview header */}
        <div className="em__header">
          <img src="/images/Brief Page Banner.webp" alt="" className="em__header-img" />
          <div className="em__header-fade" />
          <div className="em__header-content">
            <span className="em__doc-tag">Product Brief</span>
            <p className="em__doc-title">DragAura Infrastructure Thesis</p>
            <p className="em__doc-meta">V1.0 · 8 pages · May 2025</p>
          </div>
        </div>

        {/* Form section */}
        <div className="em__body">
          <button className="em__close" onClick={onClose}>✕</button>
          <p className="em__label">Enter your email for instant access</p>
          <form onSubmit={handleSubmit} className="em__form">
            <input
              type="email"
              className="em__input"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
            />
            {error && <p className="em__error">{error}</p>}
            <button type="submit" className="em__submit" disabled={loading}>
              {loading ? 'Sending…' : 'Access Brief →'}
            </button>
          </form>
          <p className="em__note">Don't worry, we won't spam your inbox! Only Important Details will be shared.</p>
        </div>

      </div>
    </div>,
    document.body
  )
}
