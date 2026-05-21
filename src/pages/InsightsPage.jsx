import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import { ARTICLES } from '../data/articles.js'
import './InsightsPage.css'

export default function InsightsPage() {
  const navigateTo = useTransitionNavigate()

  return (
    <div className="ip">
      <button className="ip__back" onClick={() => navigateTo('/')}>← Back</button>

      <div className="ip__inner">
        <div className="ip__header">
          <p className="ip__eyebrow">DragAura</p>
          <h1 className="ip__heading">Insights</h1>
          <p className="ip__sub">Analysis and perspectives on AI infrastructure, edge compute, and the future of distributed systems.</p>
        </div>

        <div className="ip__grid">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="ip__card"
              onClick={() => navigateTo(`/insights/${article.slug}`)}
            >
              <div className={`ip__cover ip__cover--${article.coverStyle}`}>
                <div className="ip__cover-grid" />
                <span className="ip__number">{article.number}</span>
              </div>
              <div className="ip__card-body">
                <span className="ip__category">{article.category}</span>
                <h2 className="ip__title">{article.title}</h2>
                <p className="ip__excerpt">{article.excerpt}</p>
                <div className="ip__meta">
                  <span>{article.date}</span>
                  <span className="ip__dot">·</span>
                  <span>{article.readTime}</span>
                </div>
                <span className="ip__read">Read article →</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
