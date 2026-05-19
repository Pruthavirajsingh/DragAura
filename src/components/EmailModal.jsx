import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './EmailModal.css'

export default function EmailModal({ onClose }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const validate = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate(email)) {
      setError('Please enter a valid email address.')
      return
    }

    // Save email with timestamp to localStorage
    const existing = JSON.parse(localStorage.getItem('da_brief_leads') || '[]')
    existing.push({ email, ts: new Date().toISOString() })
    localStorage.setItem('da_brief_leads', JSON.stringify(existing))

    onClose()
    navigate('/brief')
  }

  return (
    <div className="em__overlay" onClick={onClose}>
      <div className="em__box" onClick={(e) => e.stopPropagation()}>
        <button className="em__close" onClick={onClose}>✕</button>
        <p className="em__label">Enter your email to access the product brief</p>
        <form onSubmit={handleSubmit} className="em__form">
          <input
            type="email"
            className="em__input"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError('') }}
            autoFocus
          />
          {error && <p className="em__error">{error}</p>}
          <button type="submit" className="em__submit">Access Brief →</button>
        </form>
      </div>
    </div>
  )
}
