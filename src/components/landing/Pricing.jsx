import { Link } from 'react-router-dom'

const plans = [
  {
    tier: 'Hobby',
    price: '$5',
    cycle: '/mo',
    desc: 'For personal projects and weekend builds.',
    cta: 'Start free trial',
    features: [
      '1 active project',
      '512 MB RAM · 1 vCPU',
      '100 GB bandwidth',
      'Community support',
      'Auto SSL & subdomain',
    ],
  },
  {
    tier: 'Essential',
    price: '$20',
    cycle: '/mo',
    desc: 'For small teams shipping to production.',
    cta: 'Get started',
    featured: true,
    badge: 'Most popular',
    features: [
      '5 active projects',
      '2 GB RAM · 2 vCPU',
      '1 TB bandwidth',
      'Email support',
      'Custom domains',
      'Preview environments',
    ],
  },
  {
    tier: 'Pro',
    price: '$45',
    cycle: '/mo',
    desc: 'For production workloads at scale.',
    cta: 'Get started',
    features: [
      'Unlimited projects',
      '8 GB RAM · 4 vCPU',
      '5 TB bandwidth',
      'Priority support',
      'Team roles & permissions',
      'Advanced observability',
    ],
  },
  {
    tier: 'Custom',
    price: 'Custom',
    cycle: '',
    desc: 'For enterprises with specific needs.',
    cta: 'Contact sales',
    features: [
      'Dedicated infrastructure',
      'Custom SLA & uptime guarantee',
      'SSO / SAML',
      'Dedicated support engineer',
      'Volume discounts',
    ],
  },
]

export default function Pricing() {
  return (
    <section className="lp-section lp-light" id="pricing">
      <div className="lp-wrap">
        <div className="lp-lead lp-center" style={{ textAlign: 'center' }}>
          <h2>Simple, usage-friendly pricing</h2>
          <p>Start free and upgrade when you need more headroom. Cancel anytime.</p>
        </div>

        <div className="lp-price">
          {plans.map((p) => (
            <div className={`lp-plan ${p.featured ? 'feat' : ''}`} key={p.tier}>
              {p.badge && <span className="lp-badge">{p.badge}</span>}
              <h3>{p.tier}</h3>
              <p className="d">{p.desc}</p>
              <div className="lp-amt">
                {p.price}
                {p.cycle && <small>{p.cycle}</small>}
              </div>
              <Link to="/signup" className={`lp-btn block ${p.featured ? 'hot' : ''}`}>
                {p.cta}
              </Link>
              <ul>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
