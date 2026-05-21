import { useState } from 'react'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import { useSEO } from '../hooks/useSEO.js'
import { ARTICLES } from '../data/articles.js'
import './InsightsPage.css'

export default function InsightsPage() {
  const navigateTo = useTransitionNavigate()
  const [active, setActive] = useState(0)
  useSEO({
    title: 'Insights',
    description: 'Analysis and perspectives on AI infrastructure, edge compute, and distributed systems in India.',
    path: '/insights',
  })

  return (
    <div className="ip">
      <button className="ip__back" onClick={() => navigateTo('/')}>← Back</button>

      <div className="ip__layout">

        {/* Sticky left visual panel */}
        <div className="ip__visual">
          <div className="ip__visual-inner">
            {ARTICLES.map((article, i) => (
              <img
                key={article.slug}
                src={article.image}
                alt={article.title}
                className={`ip__visual-img${active === i ? ' ip__visual-img--on' : ''}`}
              />
            ))}
            <div className="ip__visual-fade" />
          </div>
        </div>

        {/* Right scrollable list */}
        <div className="ip__list">
          <div className="ip__header">
            <p className="ip__eyebrow">DragAura</p>
            <h1 className="ip__heading">Insights</h1>
            <p className="ip__sub">Analysis and perspectives on AI infrastructure, edge compute, and distributed systems.</p>
          </div>

          {ARTICLES.map((article, i) => (
            <div
              key={article.slug}
              className={`ip__item${active === i ? ' ip__item--active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => navigateTo(`/insights/${article.slug}`)}
            >
              <div className="ip__item-rule" />
              <img src={article.image} alt="" className="ip__item-thumb" />
              <div className="ip__item-inner">
                <div className="ip__item-left">
                  <span className="ip__item-cat">{article.category}</span>
                  <h2 className="ip__item-title">{article.title}</h2>
                </div>
                <div className="ip__item-right">
                  <p className="ip__item-excerpt">{article.excerpt}</p>
                  <div className="ip__item-footer">
                    <span className="ip__item-meta">{article.date} · {article.readTime}</span>
                    <span className="ip__item-read">Read article →</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="ip__end-rule" />
        </div>
      </div>
    </div>
  )
}
