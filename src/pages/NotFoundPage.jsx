import { useTransitionBack } from '../hooks/useTransitionNavigate.js'
import Page from '../components/Page.jsx'

export default function NotFoundPage() {
  const goBack = useTransitionBack('/')

  return (
    <Page
      eyebrow="404"
      title="This page does not exist."
      lead="The page you are looking for has moved, or never existed. The research, the brief, and the mission are all a click away."
    >
      <button className="pg__cta-btn" onClick={goBack}>
        Back to home
      </button>
    </Page>
  )
}
