import Page from '../components/Page.jsx'

export default function IndexPage() {
  return (
    <Page
      eyebrow="Index"
      title="DragAura Defense Index"
      path="/index"
      lead="A global annual index of defense capability, built to compare strength, readiness, depth, and industrial capacity across countries."
    >
      <p className="pg__note">
        Coming Soon. This index will follow a rigorous, transparent standard and will be built
        for the world from India.
      </p>

      <div className="pg__list">
        <div className="pg__list-item">
          <span className="pg__list-title">Purpose</span>
          <span className="pg__list-desc">To measure defense strength using clear, repeatable standards.</span>
        </div>
        <div className="pg__list-item">
          <span className="pg__list-title">Method</span>
          <span className="pg__list-desc">A multi-factor model that can be reviewed, compared, and refined year by year.</span>
        </div>
        <div className="pg__list-item">
          <span className="pg__list-title">Status</span>
          <span className="pg__list-desc">Concept stage. The page is live so the structure can grow with the research.</span>
        </div>
      </div>
    </Page>
  )
}
