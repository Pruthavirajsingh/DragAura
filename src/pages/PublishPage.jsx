import Page from '../components/Page.jsx'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'

const COLLECT = [
  {
    t: 'Articles',
    d: 'Clear, original explainers on a capability or a system, and how it actually works, written for analysts and builders.',
  },
  {
    t: 'Analysis',
    d: 'Deeper, sourced studies that take a system or a threat apart, using only the open and declassified record.',
  },
  {
    t: 'Reports',
    d: 'Structured assessments of capability, programmes, and the regional and global balance that decision-makers need to track.',
  },
]

export default function PublishPage() {
  const navigateTo = useTransitionNavigate()

  return (
    <Page
      eyebrow="Publish"
      title="Publish with DragAura"
      path="/publish"
      lead="We are gathering analysis, articles, and reports on the defence capabilities that shape modern conflict, and on how the systems behind them are engineered, all from the open record. If you can analyse a system clearly and source it honestly, there is a place for your work here."
    >
      <div className="pg__list">
        {COLLECT.map((i) => (
          <div key={i.t} className="pg__list-item">
            <span className="pg__list-title">{i.t}</span>
            <span className="pg__list-desc">{i.d}</span>
          </div>
        ))}
      </div>

      <p className="pg__note">
        Everything we publish is built only from open and declassified sources, and reviewed before it
        goes out. Submissions open soon. If you want to write with us, join the team.
      </p>

      <button className="pg__cta-btn" onClick={() => navigateTo('/join')}>
        Join the team
      </button>
    </Page>
  )
}
