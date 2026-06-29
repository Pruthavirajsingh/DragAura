import { useState, useEffect, useRef } from 'react'
import EmailModal from './EmailModal.jsx'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'The Brief', path: '/brief' },
  { label: 'The Mission', path: '/mission' },
  { label: 'Publish', path: '/publish' },
  { label: 'Join the team', path: '/join' },
]

export default function Navbar() {
  const [showModal, setShowModal] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (path) => { setMenuOpen(false); navigateTo(path) }

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <button className="navbar__logo" onClick={() => navigateTo('/')}>
          DragAura
        </button>
        <div className="navbar__right">
          {/* Inline links (desktop) */}
          <div className="navbar__links">
            {NAV_LINKS.map((link) => (
              <button key={link.path} className="navbar__link" onClick={() => navigateTo(link.path)}>
                <span className="navbar__plus">+</span>{link.label}
              </button>
            ))}
          </div>

          <button className="navbar__btn navbar__btn--outline" onClick={() => setShowModal(true)}>
            <span className="navbar__plus">+</span>
            <span className="navbar__btn-full">Follow the work</span>
            <span className="navbar__btn-short">Follow</span>
          </button>
          <button className="navbar__btn" onClick={() => navigateTo('/research')}>
            <span className="navbar__plus">+</span>
            <span className="navbar__btn-full">Read the Research</span>
            <span className="navbar__btn-short">Research</span>
          </button>

          {/* Hamburger (mobile) */}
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
                    <span className="navbar__plus">+</span>{link.label}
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
