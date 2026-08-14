import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import './Footer.css'

// Replace these with the real handles once the accounts exist.
const SOCIAL = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/company/dragaura' },
  { label: 'X', url: 'https://x.com/dragaura' },
]

const EXPLORE = [
  { label: 'Weapons', path: '/weapons' },
  { label: 'Compare', path: '/weapons/compare' },
  { label: 'Index', path: '/index' },
  { label: 'Read the Research', path: '/research' },
  { label: 'The Brief', path: '/brief' },
  { label: 'The Mission', path: '/mission' },
  { label: 'Publish', path: '/publish' },
  { label: 'Join the team', path: '/join' },
]

const POLICY = [
  { label: 'Sourcing & Ethics', path: '/ethics' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
]

export default function Footer() {
  const navigateTo = useTransitionNavigate()

  return (
    <footer className="ft">
      <div className="ft__inner">
        <div className="ft__top">
          <div className="ft__brand-col">
            <button className="ft__brand" onClick={() => navigateTo('/')}>DragAura</button>
            <p className="ft__tagline">Open-source defence-tech intelligence.</p>
          </div>

          <div className="ft__cols">
            <div className="ft__col">
              <p className="ft__col-title">Explore</p>
              {EXPLORE.map((l) => (
                <button key={l.path} className="ft__link" onClick={() => navigateTo(l.path)}>{l.label}</button>
              ))}
            </div>

            <div className="ft__col">
              <p className="ft__col-title">Policy</p>
              {POLICY.map((l) => (
                <button key={l.path} className="ft__link" onClick={() => navigateTo(l.path)}>{l.label}</button>
              ))}
            </div>

            <div className="ft__col">
              <p className="ft__col-title">Follow</p>
              {SOCIAL.map((s) => (
                <a key={s.label} className="ft__link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="ft__bottom">
          <span className="ft__copy">© {new Date().getFullYear()} DragAura. All rights reserved.</span>
          <span className="ft__note">An entity of the Tiesverse Foundation.</span>
        </div>
      </div>
    </footer>
  )
}
