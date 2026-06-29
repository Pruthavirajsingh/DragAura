import Page from '../components/Page.jsx'

export default function EthicsPage() {
  return (
    <Page eyebrow="Sourcing & Ethics" title="How we source, and the lines we will not cross" path="/ethics">
      <p className="pg__p">
        DragAura works with knowledge that touches national security. We take that seriously.
        This page sets out where our material comes from, and the limits we hold ourselves to.
        These are not marketing lines. They are the conditions under which this work is allowed
        to exist at all.
      </p>

      <h2 className="pg__h">Open and declassified sources only</h2>
      <p className="pg__p">
        Everything we publish is built from material that is already public: peer-reviewed and
        academic research, declassified archives, granted and expired patents, technical
        literature, and the openly described characteristics of systems already in public view.
        We do not handle classified information. We do not seek it, store it, or publish it.
      </p>

      <h2 className="pg__h">What we will not do</h2>
      <p className="pg__p">
        We do not publish anything whose main effect would be to help someone cause harm. That
        means no operational targeting information, no step-by-step instructions for building or
        weaponising a system, and nothing that meaningfully lowers the barrier to violence.
        Where a piece of knowledge would do more harm in the open than good, it stays closed.
        When we are unsure, we err toward restraint.
      </p>

      <h2 className="pg__h">Intentional, not radical, openness</h2>
      <p className="pg__p">
        We begin in public with explanatory research. As the institution grows, deeper material
        will be shared only on request, and only with verified individuals and institutions who
        have a legitimate reason to build. Access is reviewed, the way export-controlled research
        is handled, not offered as an open download.
      </p>

      <h2 className="pg__h">In service of the country</h2>
      <p className="pg__p">
        Our purpose is to strengthen India's ability to understand and build its own defence,
        not to undermine anyone's security, including its own. We study the capabilities that
        matter to India from the open record, so its engineers do not have to start from zero.
      </p>

      <h2 className="pg__h">Raising a concern</h2>
      <p className="pg__p">
        If you believe something we have published crosses a line, tell us. Write to
        <a href="mailto:hello@dragaura.com"> hello@dragaura.com</a> and we will review it
        seriously and quickly.
      </p>
    </Page>
  )
}
