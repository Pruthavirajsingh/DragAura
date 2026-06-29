import Page from '../components/Page.jsx'
import Newsletter from '../components/Newsletter.jsx'

const ROLES = [
  {
    t: 'Defence research analysts',
    d: 'People who can read the open and declassified record and explain how systems are actually engineered.',
  },
  {
    t: 'Engineers and domain experts',
    d: 'Aerospace, electronics, materials, propulsion, guidance. People who know how things really work.',
  },
  {
    t: 'Writers and editors',
    d: 'People who can turn dense technical material into something a builder will genuinely want to read.',
  },
]

export default function JoinPage() {
  return (
    <Page
      eyebrow="Join the team"
      title="Help build it"
      path="/join"
      lead="DragAura is just beginning, and we are looking for a small founding group who care about India building its own defence, and who can do the work to make the knowledge real."
    >
      <div className="pg__list">
        {ROLES.map((r) => (
          <div key={r.t} className="pg__list-item">
            <span className="pg__list-title">{r.t}</span>
            <span className="pg__list-desc">{r.d}</span>
          </div>
        ))}
      </div>

      <p className="pg__note">
        To be straight with you, this is voluntary. We have no funding and cannot pay you.
        What we offer is a real mission, real work, and a place among the people who started it.
        If that is enough, leave your email and we will reach out.
      </p>

      <Newsletter variant="block" />
    </Page>
  )
}
