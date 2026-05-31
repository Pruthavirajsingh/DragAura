import { useState, useEffect, useRef } from 'react'
import EmailModal from './EmailModal.jsx'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Insights', path: '/insights' },
]

export default function Navbar() {
  const [showModal, setShowModal] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigateTo = useTransitionNavigate()
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menuOpen])

  const go = (path) => { setMenuOpen(false); navigateTo(path) }

  return (
    <>
      <nav className="navbar">
        <button className="navbar__logo" onClick={() => navigateTo('/')}>
          DragAura
        </button>
        <div className="navbar__right">
          <button className="navbar__btn navbar__btn--outline" onClick={() => setShowModal(true)}>
            <span className="navbar__btn-full">Request Product Brief</span>
            <span className="navbar__btn-short">Brief</span>
          </button>
          <button className="navbar__btn" onClick={() => navigateTo('/invest')}>
            <span className="navbar__btn-full">Connect for Investment</span>
            <span className="navbar__btn-short">Invest</span>
          </button>

          {/* Hamburger */}
          <div className="navbar__menu-wrap" ref={menuRef}>
            <button
              className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              <span />
              <span />
              <span />
            </button>
            {menuOpen && (
              <div className="navbar__menu">
                {NAV_LINKS.map((link) => (
                  <button key={link.path} className="navbar__menu-item" onClick={() => go(link.path)}>
                    {link.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>

      {showModal && <EmailModal onClose={() => setShowModal(false)} />}
    </>
  )
}
