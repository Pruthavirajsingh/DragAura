import Page from '../components/Page.jsx'

export default function PrivacyPage() {
  return (
    <Page eyebrow="Privacy" title="Privacy Policy" path="/privacy">
      <p className="pg__updated">Last updated: June 2026</p>

      <p className="pg__p">
        DragAura is an institution in formation. This policy is deliberately short, because we
        collect very little, and we intend to keep it that way.
      </p>

      <h2 className="pg__h">What we collect</h2>
      <p className="pg__p">
        The only personal information we ask for is your email address, and only when you choose
        to give it to us through a subscribe or follow form. We do not require an account, and we
        do not ask for anything else.
      </p>

      <h2 className="pg__h">How we use it</h2>
      <p className="pg__p">
        We use your email for one purpose: to send you our research and occasional updates about
        DragAura. Nothing else. We do not sell, rent, or share your email with third parties.
      </p>

      <h2 className="pg__h">Where it is stored</h2>
      <p className="pg__p">
        Emails are stored in our own records and in the tools we use to send research. We take
        reasonable care to keep them secure, and we keep them only for as long as you wish to
        hear from us.
      </p>

      <h2 className="pg__h">Your choices</h2>
      <p className="pg__p">
        You can ask us to remove your email at any time, and we will. To unsubscribe or to have
        your data deleted, write to us at <a href="mailto:hello@dragaura.com">hello@dragaura.com</a>.
      </p>

      <h2 className="pg__h">Changes</h2>
      <p className="pg__p">
        If this policy changes as the institution grows, we will update the date above and post
        the new version here.
      </p>
    </Page>
  )
}
