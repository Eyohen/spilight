const steps = [
  { title: 'Connect your repo', body: 'Import from GitHub once. Every branch gets its own preview environment.' },
  { title: 'Push your code', body: 'We detect the runtime, build it, and run health checks before anything goes live.' },
  { title: 'Scale without thinking', body: 'Traffic grows, instances follow. Roll back to any release with one click.' },
]
const regions = ['Frankfurt', 'Virginia', 'San Francisco', 'London', 'Singapore', 'Sydney', 'São Paulo', 'Tokyo']

export default function HowItWorks() {
  return (
    <section className="lp-section" id="how">
      <div className="lp-wrap">
        <div className="lp-lead">
          <h2>From git push to production in three steps</h2>
          <p>No pipelines to wire up and no servers to patch.</p>
        </div>
        <ol className="lp-steps" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {steps.map((s, i) => (
            <li className="lp-step" key={s.title}>
              <span className="n">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="lp-regions" aria-label="Available regions">
          {regions.map((r) => <span key={r}>{r}</span>)}
        </div>
      </div>
    </section>
  )
}
