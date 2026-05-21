import { useState } from 'react'
import EmailModal from './EmailModal.jsx'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import './Navbar.css'

export default function Navbar() {
  const [showModal, setShowModal] = useState(false)
  const navigateTo = useTransitionNavigate()

  return (
    <>
      <nav className="navbar">
        <div className="navbar__left">
          <button className="navbar__logo" onClick={() => navigateTo('/')}>
            DragAura
          </button>
          <button className="navbar__nav-link" onClick={() => navigateTo('/insights')}>
            Insights
          </button>
        </div>
        <div className="navbar__right">
          <button className="navbar__btn navbar__btn--outline" onClick={() => setShowModal(true)}>
            <span className="navbar__btn-full">Request Product Brief</span>
            <span className="navbar__btn-short">Brief</span>
          </button>
          <a href="mailto:invest@dragaura.com" className="navbar__btn">
            <span className="navbar__btn-full">Connect for Investment</span>
            <span className="navbar__btn-short">Invest</span>
          </a>
        </div>
      </nav>

      {showModal && <EmailModal onClose={() => setShowModal(false)} />}
    </>
  )
}
