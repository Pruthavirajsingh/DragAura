import { useState } from 'react'
import EmailModal from './EmailModal.jsx'
import './Navbar.css'

export default function Navbar() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <nav className="navbar">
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
