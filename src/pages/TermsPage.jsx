import Page from '../components/Page.jsx'

export default function TermsPage() {
  return (
    <Page eyebrow="Terms" title="Terms of Use" path="/terms">
      <p className="pg__updated">Last updated: June 2026</p>

      <p className="pg__p">
        By using this website you agree to these terms. They are short and written plainly,
        on purpose.
      </p>

      <h2 className="pg__h">What this site is</h2>
      <p className="pg__p">
        DragAura publishes research and analysis on how defence technology is engineered, built
        only from open and declassified sources. The material is provided for education and
        research. It is offered in good faith and as is, with no warranty of completeness or fitness
        for any particular purpose.
      </p>

      <h2 className="pg__h">Using our work</h2>
      <p className="pg__p">
        You are welcome to read, share, and learn from what we publish. If you quote or build on
        it, please attribute it to DragAura. You may not present our work as your own, or use it
        in any way that breaks the law or the principles set out in our Sourcing and Ethics policy.
      </p>

      <h2 className="pg__h">Intellectual property</h2>
      <p className="pg__p">
        Unless attributed to another source, the writing and analysis on this site belong to
        DragAura. Sources we draw on remain the property of their respective owners and are cited
        where used.
      </p>

      <h2 className="pg__h">Changes and contact</h2>
      <p className="pg__p">
        We may update these terms as the institution grows, and will post any changes here. These
        terms are governed by the laws of India. Questions can be sent to
        <a href="mailto:hello@dragaura.com"> hello@dragaura.com</a>.
      </p>
    </Page>
  )
}
