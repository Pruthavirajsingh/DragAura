import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import { useSEO } from '../hooks/useSEO.js'
import { ARTICLES } from '../data/articles.js'
import './ArticlePage.css'

function ArticleSchema({ article }) {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      datePublished: '2025-05-01',
      author: { '@type': 'Organization', name: 'DragAura' },
      publisher: { '@type': 'Organization', name: 'DragAura', url: 'https://dragaura.com' },
      image: `https://dragaura.com${article.heroImage}`,
      url: `https://dragaura.com/insights/${article.slug}`,
    }
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id   = 'article-schema'
    el.text = JSON.stringify(schema)
    document.head.appendChild(el)
    return () => { document.getElementById('article-schema')?.remove() }
  }, [article])
  return null
}

export default function ArticlePage() {
  const { slug } = useParams()
  const navigateTo = useTransitionNavigate()
  const article = ARTICLES.find((a) => a.slug === slug)

  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  useSEO({
    title:       article?.title,
    description: article?.excerpt,
    path:        article ? `/insights/${article.slug}` : '/insights',
    image:       article ? `https://dragaura.com${article.heroImage}` : undefined,
  })

  if (!article) {
    return (
      <div className="ap ap--404">
        <button className="ap__back" onClick={() => navigateTo('/insights')}>← Back to Insights</button>
        <p className="ap__404-text">Article not found.</p>
      </div>
    )
  }

  return (
    <div className="ap">
      <ArticleSchema article={article} />
      <button className="ap__back" onClick={() => navigateTo('/insights')}>← Insights</button>

      <div className="ap__hero">
        <img src={article.heroImage} alt={article.title} className="ap__hero-img" />
        <div className="ap__hero-fade" />
        <div className="ap__hero-content">
          <span className="ap__category">{article.category}</span>
          <h1 className="ap__heading">{article.title}</h1>
          <div className="ap__meta">
            <span>{article.date}</span>
            <span className="ap__dot">·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </div>

      <div className="ap__inner">
        <div className="ap__rule" />
        {article.sections.map((section, i) => (
          <div key={i} className="ap__section">
            {section.heading && (
              <h2 className="ap__section-heading">{section.heading}</h2>
            )}
            {section.paragraphs.map((para, j) => (
              <p key={j} className="ap__para">{para}</p>
            ))}
          </div>
        ))}

        <div className="ap__footer-rule" />
        <div className="ap__nav">
          <button className="ap__nav-back" onClick={() => navigateTo('/insights')}>
            ← Back to Insights
          </button>
          <p className="ap__brand">DragAura</p>
        </div>
      </div>
    </div>
  )
}
