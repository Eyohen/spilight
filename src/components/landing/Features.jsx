const regions = ['fra1', 'iad1', 'sfo1', 'lhr1', 'sin1', 'syd1', 'gru1', 'nrt1']

export default function Features() {
  return (
    <section className="lp-section lp-light" id="product">
      <div className="lp-wrap">
        <div className="lp-lead lp-center" style={{ textAlign: 'center' }}>
          <h2>Everything you need to ship, nothing you have to manage</h2>
          <p>Spilight runs the infrastructure layer so your team can stay on the product.</p>
        </div>

        <div className="lp-bento">
          <article className="lp-tile s4">
            <h3>Instant deploys</h3>
            <p>Push to git and go live in seconds, with zero-downtime builds on every commit.</p>
            <div className="lp-viz">
              <div className="lp-code">
{`$ `}<span className="w">git push spilight main</span>{`
`}<span className="p">›</span>{` building acme/api …… 4.1s
`}<span className="p">›</span>{` health checks …………… 3/3
`}<span className="g">✓</span>{` live at `}<span className="w">api.spilight.app</span>
              </div>
            </div>
          </article>

          <article className="lp-tile s2">
            <h3>Global edge network</h3>
            <p>Services run close to your users and scale on their own.</p>
            <div className="lp-viz">
              <div className="lp-chips">{regions.map((r) => <span key={r}>{r}</span>)}</div>
            </div>
          </article>

          <article className="lp-tile s3">
            <h3>Built-in observability</h3>
            <p>Logs, metrics, and alerts out of the box, so you always know what’s happening.</p>
            <div className="lp-viz">
              <svg className="lp-spark" viewBox="0 0 300 90" preserveAspectRatio="none" aria-label="Request latency over time">
                <defs>
                  <linearGradient id="lpSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#5F7C9B" stopOpacity=".35" />
                    <stop offset="1" stopColor="#5F7C9B" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 62 L30 56 L60 64 L90 40 L120 48 L150 30 L180 42 L210 24 L240 34 L270 18 L300 26 L300 90 L0 90Z" fill="url(#lpSpark)" />
                <path d="M0 62 L30 56 L60 64 L90 40 L120 48 L150 30 L180 42 L210 24 L240 34 L270 18 L300 26" fill="none" stroke="#5F7C9B" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </article>

          <article className="lp-tile s3">
            <h3>Usage-based pricing</h3>
            <p>Pay only for what you use. Clear bills, no surprise overages.</p>
            <div className="lp-viz">
              <div className="lp-bars">
                {[['Compute', 64, '$12.80'], ['Bandwidth', 38, '$7.60'], ['Storage', 18, '$1.40']].map(([k, w, v]) => (
                  <div className="lp-bar-row" key={k}>
                    <span>{k}</span>
                    <span className="lp-track"><b style={{ width: `${w}%` }} /></span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
