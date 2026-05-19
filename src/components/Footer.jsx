import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__brand">DragAura</span>
        <span className="footer__copy">© {new Date().getFullYear()} DragAura. All rights reserved.</span>
      </div>
    </footer>
  )
}
