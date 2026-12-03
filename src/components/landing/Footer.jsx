import { Link } from 'react-router-dom'
import LogoMark from './LogoMark.jsx'

const columns = [
  { title: 'Product', links: [['Platform', '/platform'], ['Workflow', '/workflow'], ['Pricing', '/pricing']] },
  { title: 'Account', links: [['Log in', '/login'], ['Sign up', '/signup'], ['Waitlist', '/waitlist']] },
  { title: 'Legal', links: [['Privacy', '/privacy']] },
]

export default function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-wrap">
        <div className="lp-foot-top">
          <div>
            <a href="#top" className="lp-logo" style={{ color: 'var(--lp-ink)' }}>
              <LogoMark />
              Spilight
            </a>
            <p>The server platform for teams who’d rather build product than manage infrastructure.</p>
          </div>
          {columns.map((col) => (
            <div className="lp-foot-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map(([label, to]) => <Link to={to} key={label}>{label}</Link>)}
            </div>
          ))}
        </div>
        <div className="lp-foot-bot">
          <span>© {new Date().getFullYear()} Spilight, Inc. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
