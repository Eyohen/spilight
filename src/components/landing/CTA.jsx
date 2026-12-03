import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="lp-section lp-final">
      <div className="lp-wrap">
        <h2>Ready to ship your next idea?</h2>
        <p>Join the developers building and scaling on Spilight.</p>
        <div className="lp-cta">
          <Link to="/signup" className="lp-btn hot">Start deploying free</Link>
          <Link to="/waitlist" className="lp-btn">Talk to sales</Link>
        </div>
      </div>
    </section>
  )
}
