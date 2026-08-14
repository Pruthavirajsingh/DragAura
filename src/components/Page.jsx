import { useEffect } from 'react'
import { useTransitionBack } from '../hooks/useTransitionNavigate.js'
import { useSEO } from '../hooks/useSEO.js'
import Footer from './Footer.jsx'
import './Page.css'

export default function Page({ eyebrow, title, lead, path, children, wide = false, centered = false }) {
  const goBack = useTransitionBack('/')

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useSEO({
    title: eyebrow || title,
    description: typeof lead === 'string' ? lead : undefined,
    path,
  })

  return (
    <div className="pg">
      <button className="pg__back" onClick={goBack}>← Back</button>
      <div className={`pg__inner${wide ? ' pg__inner--wide' : ''}`}>
        <header className={`pg__header${centered ? ' pg__header--centered' : ''}`}>
          {eyebrow && <p className="pg__eyebrow">{eyebrow}</p>}
          <h1 className="pg__title">{title}</h1>
          {lead && <p className="pg__lead">{lead}</p>}
        </header>
        {children}
      </div>
      <Footer />
    </div>
  )
}
