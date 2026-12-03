const stats = [
  { num: '99.99%', label: 'Uptime SLA on Pro and Custom plans' },
  { num: '<50ms', label: 'Average global cold start' },
  { num: '150+', label: 'Countries served by our edge network' },
]

export default function Stats() {
  return (
    <section className="lp-stats">
      <div className="lp-wrap">
        {stats.map((s) => (
          <div key={s.label}>
            <b>{s.num}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
