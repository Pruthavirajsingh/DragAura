import { useEffect, useRef, useState } from 'react'
import './DemandChart.css'

// Sources: JLL, CBRE, Cushman & Wakefield India data centre reports; AI projection aligned with
// the "nearly 10 GW this decade" industry consensus cited in DragAura's positioning.
const HISTORICAL = [
  { year: 2019, gw: 0.50 },
  { year: 2020, gw: 0.55 },
  { year: 2021, gw: 0.72 },
  { year: 2022, gw: 0.96 },
  { year: 2023, gw: 1.30 },
  { year: 2024, gw: 1.72 },
]

const TRADITIONAL = [
  { year: 2024, gw: 1.72 },
  { year: 2025, gw: 2.10 },
  { year: 2026, gw: 2.55 },
  { year: 2027, gw: 3.10 },
  { year: 2028, gw: 3.65 },
  { year: 2029, gw: 4.20 },
  { year: 2030, gw: 4.70 },
]

const AI_DEMAND = [
  { year: 2024, gw: 1.72 },
  { year: 2025, gw: 2.45 },
  { year: 2026, gw: 3.60 },
  { year: 2027, gw: 5.10 },
  { year: 2028, gw: 6.80 },
  { year: 2029, gw: 8.40 },
  { year: 2030, gw: 10.0 },
]

const PAD = { top: 48, right: 56, bottom: 52, left: 58 }
const VW = 760, VH = 340
const CW = VW - PAD.left - PAD.right
const CH = VH - PAD.top - PAD.bottom
const MIN_YEAR = 2019, MAX_YEAR = 2030, MAX_GW = 11

const xs = yr  => PAD.left + ((yr - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * CW
const ys = gw  => PAD.top  + CH - (gw / MAX_GW) * CH
const toD = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${xs(p.year).toFixed(1)},${ys(p.gw).toFixed(1)}`).join(' ')
const toArea = (top, bot) =>
  toD(top) + ' ' + [...bot].reverse().map(p => `L${xs(p.year).toFixed(1)},${ys(p.gw).toFixed(1)}`).join(' ') + ' Z'

const Y_TICKS  = [0, 2, 4, 6, 8, 10]
const X_LABELS = [2019, 2021, 2023, 2025, 2027, 2029]

export default function DemandChart() {
  const wrapRef = useRef(null)
  const svgRef  = useRef(null)
  const [on,  setOn]  = useState(false)
  const [tip, setTip] = useState(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setOn(true) },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const onMove = (e) => {
    const svg = svgRef.current
    if (!svg || !on) return
    const rect = svg.getBoundingClientRect()
    const mx   = (e.clientX - rect.left) / rect.width * VW
    const yr   = Math.round(Math.max(MIN_YEAR, Math.min(MAX_YEAR,
      MIN_YEAR + (mx - PAD.left) / CW * (MAX_YEAR - MIN_YEAR)
    )))
    setTip({
      yr,
      hist: HISTORICAL.find(p => p.year === yr)?.gw,
      trad: TRADITIONAL.find(p => p.year === yr)?.gw,
      ai:   AI_DEMAND.find(p => p.year === yr)?.gw,
      svgX: xs(yr),
    })
  }

  const tipLeft = tip
    ? `${Math.max(6, Math.min(80, (tip.svgX / VW) * 100))}%`
    : '50%'

  return (
    <div ref={wrapRef} className={`dc${on ? ' dc--on' : ''}`}>
      <p className="dc__title">India — data centre power demand (GW), 2019 – 2030</p>

      <div className="dc__wrap" onMouseMove={onMove} onMouseLeave={() => setTip(null)}>
        <svg ref={svgRef} viewBox={`0 0 ${VW} ${VH}`} className="dc__svg">

          {/* Grid + Y axis */}
          {Y_TICKS.map(gw => (
            <g key={gw}>
              <line x1={PAD.left} y1={ys(gw)} x2={PAD.left + CW} y2={ys(gw)}
                    stroke="#1e1e1e" strokeWidth="1" />
              <text x={PAD.left - 10} y={ys(gw) + 4} className="dc__tick" textAnchor="end">
                {gw}
              </text>
            </g>
          ))}

          {/* X axis labels */}
          {X_LABELS.map(yr => (
            <text key={yr} x={xs(yr)} y={PAD.top + CH + 22} className="dc__tick" textAnchor="middle">
              {yr}
            </text>
          ))}

          {/* GW unit */}
          <text x={PAD.left - 10} y={PAD.top - 20} className="dc__unit" textAnchor="end">GW</text>

          {/* Forecast divider */}
          <line x1={xs(2024)} y1={PAD.top - 8} x2={xs(2024)} y2={PAD.top + CH}
                stroke="#282828" strokeWidth="1" strokeDasharray="5 4" />
          <text x={xs(2024)} y={PAD.top - 14} className="dc__divider" textAnchor="middle">
            forecast →
          </text>

          {/* ── Animated group (clip reveals left→right) ── */}
          <g className="dc__anim">

            {/* Gap fill */}
            <path d={toArea(AI_DEMAND, TRADITIONAL)} fill="rgba(255,255,255,0.055)" />

            {/* Traditional growth */}
            <path d={toD(TRADITIONAL)} fill="none"
                  stroke="rgba(255,255,255,0.32)" strokeWidth="1.8"
                  strokeLinejoin="round" strokeLinecap="round" />

            {/* AI demand */}
            <path d={toD(AI_DEMAND)} fill="none"
                  stroke="#ffffff" strokeWidth="2.6"
                  strokeLinejoin="round" strokeLinecap="round" />

            {/* Historical */}
            <path d={toD(HISTORICAL)} fill="none"
                  stroke="#4a4a4a" strokeWidth="2"
                  strokeLinejoin="round" strokeLinecap="round"
                  strokeDasharray="6 4" />

            {/* Dots */}
            {HISTORICAL.map(p  => <circle key={p.year} cx={xs(p.year)} cy={ys(p.gw)} r="3"   fill="#555" />)}
            {TRADITIONAL.map(p => <circle key={p.year} cx={xs(p.year)} cy={ys(p.gw)} r="3"   fill="rgba(255,255,255,0.38)" />)}
            {AI_DEMAND.map(p   => <circle key={p.year} cx={xs(p.year)} cy={ys(p.gw)} r="3.8" fill="#fff" />)}

            {/* End annotations */}
            <text x={xs(2030) + 9} y={ys(10.0) + 4}  className="dc__ann">10 GW</text>
            <text x={xs(2030) + 9} y={ys(4.70) + 4}  className="dc__ann dc__ann--dim">4.7 GW</text>

            {/* Gap label */}
            <text x={xs(2028)} y={ys(6.75)} className="dc__gap" textAnchor="middle">
              infrastructure gap
            </text>
          </g>

          {/* Crosshair */}
          {tip && on && (
            <line x1={tip.svgX} y1={PAD.top} x2={tip.svgX} y2={PAD.top + CH}
                  stroke="#303030" strokeWidth="1" />
          )}
        </svg>

        {/* Tooltip */}
        {tip && on && (
          <div className="dc__tip" style={{ left: tipLeft }}>
            <div className="dc__tip-yr">{tip.yr}</div>
            {tip.ai   && <div className="dc__tip-row r-ai">AI-driven&nbsp;&nbsp;&nbsp;{tip.ai} GW</div>}
            {tip.trad && <div className="dc__tip-row r-tr">Traditional&nbsp;{tip.trad} GW</div>}
            {tip.hist && <div className="dc__tip-row r-hi">Historical&nbsp;&nbsp;{tip.hist} GW</div>}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="dc__legend">
        <span className="dc__leg l-hi">─ ─ Historical (actual)</span>
        <span className="dc__leg l-tr">── Traditional growth</span>
        <span className="dc__leg l-ai">── AI-driven demand</span>
      </div>
    </div>
  )
}
