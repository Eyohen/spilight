import { useEffect, useRef } from 'react'

// Beams enter from the top-right and land on region nodes (ported from the Prism mock).
const NODES = [[.12,.78],[.26,.9],[.42,.84],[.58,.92],[.74,.82],[.88,.7],[.06,.4],[.94,.38],[.2,.2],[.8,.12]]

export default function BeamCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current
    const x = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W, H, beams = [], raf

    const size = () => {
      const D = Math.min(window.devicePixelRatio || 1, 2)
      W = c.clientWidth; H = c.clientHeight
      c.width = W * D; c.height = H * D
      x.setTransform(D, 0, 0, D, 0, 0)
    }
    const pt = (b, t) => {
      const u = 1 - t
      return [u*u*b.o[0] + 2*u*t*b.m[0] + t*t*b.e[0], u*u*b.o[1] + 2*u*t*b.m[1] + t*t*b.e[1]]
    }
    const spawn = (i) => {
      const n = NODES[i % NODES.length]
      const o = [W * (1.02 + Math.random() * .06), -H * .04 + Math.random() * H * .12]
      const e = [n[0] * W, n[1] * H]
      return { o, e, m: [(o[0] + e[0]) / 2 + (Math.random() - .5) * W * .2, (o[1] + e[1]) / 2 - H * .1 + Math.random() * H * .2], t: -Math.random() * .8, s: .0035 + Math.random() * .004, pulse: 0 }
    }
    const init = () => { beams = Array.from({ length: 14 }, (_, i) => spawn(i)) }

    const frame = () => {
      x.clearRect(0, 0, W, H)
      const g = x.createRadialGradient(W, 0, 0, W, 0, W * .55)
      g.addColorStop(0, 'rgba(95,124,155,.38)'); g.addColorStop(1, 'rgba(95,124,155,0)')
      x.fillStyle = g; x.fillRect(0, 0, W, H)
      NODES.forEach((n) => { x.beginPath(); x.arc(n[0] * W, n[1] * H, 2.2, 0, 6.283); x.fillStyle = 'rgba(169,194,220,.4)'; x.fill() })
      x.lineCap = 'round'
      beams.forEach((b, i) => {
        if (!still) b.t += b.s
        if (b.t > 1) {
          b.pulse = 1; b.e0 = b.e; b.t = -.2 - Math.random() * .6
          const nb = spawn(i + Math.floor(Math.random() * NODES.length))
          b.o = nb.o; b.m = nb.m; b.e = nb.e; b.s = nb.s
        }
        if (b.t > 0) {
          const L = 18
          for (let k = 0; k < L; k++) {
            const t1 = b.t - (L - k) * .012
            if (t1 < 0) continue
            const p = pt(b, t1), q = pt(b, Math.min(t1 + .012, 1)), a = k / L
            x.strokeStyle = `rgba(${95 + a * 100 | 0},${124 + a * 90 | 0},${155 + a * 70 | 0},${a * a * .9})`
            x.lineWidth = .6 + a * 1.8
            x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke()
          }
          const h = pt(b, Math.min(b.t, 1))
          x.beginPath(); x.arc(h[0], h[1], 2.4, 0, 6.283)
          x.fillStyle = '#e9f2fb'; x.shadowColor = '#5F7C9B'; x.shadowBlur = 14; x.fill(); x.shadowBlur = 0
        }
        if (b.pulse > 0 && b.e0) {
          x.beginPath(); x.arc(b.e0[0], b.e0[1], 4 + (1 - b.pulse) * 22, 0, 6.283)
          x.strokeStyle = `rgba(140,170,200,${b.pulse * .6})`; x.lineWidth = 1.2; x.stroke()
          b.pulse -= still ? 1 : .018
        }
      })
      if (!still) raf = requestAnimationFrame(frame)
    }
    const start = () => {
      size(); init()
      if (still) { beams.forEach((b) => { b.t = .6 }); frame() }
    }
    start()
    if (!still) frame()
    const onResize = () => { cancelAnimationFrame(raf); start(); if (!still) frame() }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} className="lp-fx" aria-hidden="true" />
}
