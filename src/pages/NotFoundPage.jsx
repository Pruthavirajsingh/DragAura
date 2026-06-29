import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import Page from '../components/Page.jsx'

export default function NotFoundPage() {
  const navigateTo = useTransitionNavigate()

  return (
    <Page
      eyebrow="404"
      title="This page does not exist."
      lead="The page you are looking for has moved, or never existed. The research, the brief, and the mission are all a click away."
    >
      <button className="pg__cta-btn" onClick={() => navigateTo('/')}>
        Back to home
      </button>
    </Page>
  )
}
