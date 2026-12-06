import { useState } from 'react'
import { Link } from 'react-router-dom'

const ANNUAL_DISCOUNT = 0.1 // 10% off when paying for a full year
const money = (n) => `$${n.toFixed(2)}`

const plans = [
  {
    tier: 'Hobby',
    price: '$12.99',
    monthly: 12.99,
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
    price: '$24.99',
    monthly: 24.99,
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
  const [yearly, setYearly] = useState(false)

  return (
    <section className="lp-section lp-light" id="pricing">
      <div className="lp-wrap">
        <div className="lp-lead lp-center" style={{ textAlign: 'center' }}>
          <h2>Simple, usage-friendly pricing</h2>
          <p>Start free and upgrade when you need more headroom. Cancel anytime.</p>
        </div>

        <div className="lp-billing" role="group" aria-label="Billing period">
          <button type="button" className={!yearly ? 'on' : ''} aria-pressed={!yearly} onClick={() => setYearly(false)}>
            Monthly
          </button>
          <button type="button" className={yearly ? 'on' : ''} aria-pressed={yearly} onClick={() => setYearly(true)}>
            Yearly <span>Save 10%</span>
          </button>
        </div>

        <div className="lp-price">
          {plans.map((p) => (
            <div className={`lp-plan ${p.featured ? 'feat' : ''}`} key={p.tier}>
              {p.badge && <span className="lp-badge">{p.badge}</span>}
              <h3>{p.tier}</h3>
              <p className="d">{p.desc}</p>
              <div className="lp-amt">
                {p.monthly && yearly ? money(p.monthly * 12 * (1 - ANNUAL_DISCOUNT)) : p.price}
                {p.cycle && <small>{yearly ? '/yr' : p.cycle}</small>}
              </div>
              {p.monthly && (
                <p className="lp-note">
                  {yearly ? `${money(p.monthly * (1 - ANNUAL_DISCOUNT))}/mo, billed yearly` : 'Billed monthly'}
                </p>
              )}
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
