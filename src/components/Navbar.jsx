import { useState } from 'react'
import EmailModal from './EmailModal.jsx'
import './Navbar.css'

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452H17.21v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.987V9h3.102v1.561h.046c.432-.82 1.49-1.682 3.067-1.682 3.28 0 3.885 2.159 3.885 4.966v6.607zM5.337 7.433a1.8 1.8 0 1 1 0-3.601 1.8 1.8 0 0 1 0 3.601zM6.956 20.452H3.716V9h3.24v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

export default function Navbar() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <nav className="navbar">
        <div className="navbar__right">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
             className="navbar__icon" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer"
             className="navbar__icon" aria-label="X / Twitter">
            <TwitterIcon />
          </a>
          <button className="navbar__btn navbar__btn--outline" onClick={() => setShowModal(true)}>
            Request Product Brief
          </button>
          <a href="mailto:invest@dragaura.com" className="navbar__btn">
            Connect for Investment
          </a>
        </div>
      </nav>

      {/* Mobile bottom CTA bar */}
      <div className="navbar__mobile-cta">
        <button className="navbar__mobile-btn navbar__mobile-btn--outline" onClick={() => setShowModal(true)}>
          Request Product Brief
        </button>
        <a href="mailto:invest@dragaura.com" className="navbar__mobile-btn navbar__mobile-btn--fill">
          Connect for Investment
        </a>
      </div>

      {showModal && <EmailModal onClose={() => setShowModal(false)} />}
    </>
  )
}
