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
        <button className="navbar__logo" onClick={() => navigateTo('/')}>
          DragAura
        </button>
        <div className="navbar__right">
          <button className="navbar__btn navbar__btn--outline" onClick={() => setShowModal(true)}>
            Request Product Brief
          </button>
          <a href="mailto:invest@dragaura.com" className="navbar__btn">
            Connect for Investment
          </a>
        </div>
      </nav>

      {showModal && <EmailModal onClose={() => setShowModal(false)} />}
    </>
  )
}
