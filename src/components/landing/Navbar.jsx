import { useState } from 'react'
import { Link } from 'react-router-dom'
import LogoMark from './LogoMark.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="lp-nav">
      <div className="lp-wrap">
        <a href="#top" className="lp-logo" aria-label="Spilight home">
          <LogoMark />
          Spilight
        </a>

        <div className={`lp-menu ${open ? 'open' : ''}`}>
          <nav className="lp-links" aria-label="Primary">
            <a href="#product" onClick={close}>Product</a>
            <a href="#how" onClick={close}>How it works</a>
            <a href="#pricing" onClick={close}>Pricing</a>
          </nav>
          <div className="lp-actions">
            <Link to="/login" className="lp-btn sm" onClick={close}>Log in</Link>
            <Link to="/signup" className="lp-btn sm hot" onClick={close}>Start deploying</Link>
          </div>
        </div>

        <button
          className="lp-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
