import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import Newsletter from './Newsletter.jsx'
import './EmailModal.css'

export default function EmailModal({ onClose }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  return createPortal(
    <div className="em__overlay" onClick={onClose}>
      <div className="em__box" onClick={(e) => e.stopPropagation()}>
        <button className="em__close" onClick={onClose} aria-label="Close">✕</button>

        <p className="em__eyebrow">Follow the work</p>
        <h2 className="em__title">Open-source intelligence, in the open.</h2>
        <p className="em__text">
          We are only just beginning. Leave your email and every new study of the
          capabilities that shape modern conflict reaches you the day it goes out. Nothing else.
        </p>

        <Newsletter variant="modal" />
      </div>
    </div>,
    document.body
  )
}
