import Page from '../components/Page.jsx'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'

const COLLECT = [
  {
    t: 'Articles',
    d: 'Clear, original explainers on how a system or a principle in defence technology actually works, written for builders.',
  },
  {
    t: 'Research',
    d: 'Deeper, sourced studies that take a system or a problem apart, using only the open and declassified record.',
  },
  {
    t: 'Reports',
    d: 'Structured analysis on capability, programmes, and the state of Indian defence and self-reliance.',
  },
]

export default function PublishPage() {
  const navigateTo = useTransitionNavigate()

  return (
    <Page
      eyebrow="Publish"
      title="Publish with DragAura"
      path="/publish"
      lead="We are gathering articles, research, and reports on how the world's defence technology is engineered, and we want yours. If you can explain a system clearly and source it honestly, there is a place for your work here."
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
