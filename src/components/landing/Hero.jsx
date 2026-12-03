import { Link } from 'react-router-dom'
import BeamCanvas from './BeamCanvas.jsx'

const services = [
  { name: 'api-gateway', state: 'Live', meta: 'fra1 · 3 instances', on: true },
  { name: 'billing-worker', state: 'Scaling', meta: 'iad1 · 2 → 5 instances', scale: true },
  { name: 'postgres-main', state: 'Live', meta: 'private network' },
]

const log = [
  ['14:02:08', 'Cloning github.com/acme/api @ main'],
  ['14:02:10', 'Detected Node 20 · installing dependencies'],
  ['14:02:15', 'Build complete in 4.1s'],
  ['14:02:17', 'Health check passed on 3/3 instances', 'ok'],
  ['14:02:18', 'Promoted to production · zero downtime', 'ok'],
  ['14:02:22', 'https://api.spilight.app is live', 'hl'],
]

export default function Hero() {
  return (
    <section className="lp-hero">
      <BeamCanvas />
      <div className="lp-wrap">
        <h1>
          Deploy without limits.
          <span>Ship in seconds, not sprints.</span>
        </h1>
        <p className="sub">
          Spilight is the infrastructure platform for teams who’d rather build product than
          manage servers. Push your code and we handle builds, scaling, networking, and
          observability.
        </p>
        <div className="lp-cta">
          <Link to="/signup" className="lp-btn hot">Start deploying free</Link>
          <a href="#how" className="lp-btn">See how it works</a>
        </div>
        <div className="lp-cmd">
          <i className="lp-live" />
          <span>git push spilight main</span>
          <b>live in 14s</b>
        </div>

        <div className="lp-stage">
          <div className="lp-window" role="img" aria-label="Spilight dashboard showing services and a live deployment log">
            <div className="lp-bar">
              <i /><i /><i />
              <span>acme / production / deployments</span>
            </div>
            <div className="lp-win-body">
              <div className="lp-svc">
                {services.map((s) => (
                  <div className={`lp-svc-row ${s.on ? 'on' : ''}`} key={s.name}>
                    <strong>{s.name}</strong>
                    <em><i className={`lp-dot ${s.scale ? 'scale' : ''}`} />{s.state}</em>
                    <small>{s.meta}</small>
                  </div>
                ))}
              </div>
              <div className="lp-log">
                {log.map(([time, text, tone], i) => (
                  <p key={time} style={{ '--i': i }} className={tone}>
                    <span className="t">{time}</span>{text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
