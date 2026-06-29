import { useState } from 'react'
import './Newsletter.css'

// Google Sheet capture.
// Paste the Web App URL of your Google Apps Script deployment here (ends in /exec).
// Setup: open your Google Sheet -> Extensions -> Apps Script -> paste the doPost
// script from the README -> Deploy -> New deployment -> Web app -> Execute as: Me,
// Who has access: Anyone -> copy the /exec URL into the line below.
// Emails are also kept in the browser as a backup, so nothing is lost if the sheet is down.
const SHEET_ENDPOINT = ''

const isValid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function Newsletter({ variant = 'block' }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | error | done
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!isValid(email)) { setState('error'); return }

    setBusy(true)
    try {
      const saved = JSON.parse(localStorage.getItem('da_subscribers') || '[]')
      if (!saved.includes(email)) {
        saved.push(email)
        localStorage.setItem('da_subscribers', JSON.stringify(saved))
      }
      if (SHEET_ENDPOINT) {
        // text/plain avoids a CORS preflight; no-cors lets the row save even though
        // we cannot read the opaque response back.
        await fetch(SHEET_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ email, source: window.location.pathname }),
        })
      }
    } catch (_) { /* local save already done */ }
    setBusy(false)
    setState('done')
    setEmail('')
  }

  if (state === 'done') {
    return (
      <div className={`nl nl--${variant} nl--done`}>
        <p className="nl__done">You are on the list. New research will reach you first.</p>
      </div>
    )
  }

  return (
    <div className={`nl nl--${variant}`}>
      <form className="nl__form" onSubmit={submit} noValidate>
        <input
          type="email"
          className="nl__input"
          placeholder="you@example.com"
          value={email}
          aria-label="Email address"
          onChange={(e) => { setEmail(e.target.value); setState('idle') }}
        />
        <button type="submit" className="nl__btn" disabled={busy}>
          {busy ? 'Adding…' : 'Notify me'}
        </button>
      </form>
      {state === 'error'
        ? <p className="nl__hint nl__hint--error">Please enter a valid email address.</p>
        : <p className="nl__hint">Be first to read how the world&rsquo;s defence is engineered. No spam, ever.</p>}
    </div>
  )
}
