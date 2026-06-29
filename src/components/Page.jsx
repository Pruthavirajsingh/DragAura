import { useEffect } from 'react'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import { useSEO } from '../hooks/useSEO.js'
import Footer from './Footer.jsx'
import './Page.css'

export default function Page({ eyebrow, title, lead, path, children }) {
  const navigateTo = useTransitionNavigate()

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useSEO({
    title: eyebrow || title,
    description: typeof lead === 'string' ? lead : undefined,
    path,
  })

  return (
    <div className="pg">
      <button className="pg__back" onClick={() => navigateTo('/')}>← DragAura</button>
      <div className="pg__inner">
        {eyebrow && <p className="pg__eyebrow">{eyebrow}</p>}
        <h1 className="pg__title">{title}</h1>
        {lead && <p className="pg__lead">{lead}</p>}
        {children}
      </div>
      <Footer />
    </div>
  )
}
