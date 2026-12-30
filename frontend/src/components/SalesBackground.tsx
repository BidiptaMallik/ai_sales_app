import { useEffect, useState } from 'react'

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listener = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, [])

  return reduced
}

const BARS = [
  { x: 40, h: 90, wick: 34, delay: '0s' },
  { x: 85, h: 140, wick: 42, delay: '0.4s' },
  { x: 130, h: 115, wick: 28, delay: '0.8s' },
  { x: 175, h: 180, wick: 48, delay: '1.2s' },
  { x: 220, h: 155, wick: 36, delay: '1.6s' },
  { x: 265, h: 225, wick: 52, delay: '2.0s' },
  { x: 310, h: 195, wick: 40, delay: '2.4s' },
  { x: 355, h: 260, wick: 58, delay: '2.8s' },
  { x: 980, h: 120, wick: 36, delay: '0.3s' },
  { x: 1025, h: 175, wick: 45, delay: '0.9s' },
  { x: 1070, h: 150, wick: 32, delay: '1.5s' },
  { x: 1115, h: 230, wick: 54, delay: '2.1s' },
  { x: 1160, h: 205, wick: 44, delay: '2.7s' },
  { x: 1205, h: 280, wick: 62, delay: '3.2s' },
  { x: 1250, h: 250, wick: 50, delay: '3.6s' },
  { x: 1295, h: 320, wick: 68, delay: '4.0s' },
]

const PARTICLES = [
  { cx: 140, cy: 620, r: 2.5, dur: '14s', delay: '0s', color: 'var(--sales-emerald)' },
  { cx: 320, cy: 700, r: 3, dur: '18s', delay: '-4s', color: 'var(--sales-teal)' },
  { cx: 540, cy: 660, r: 2, dur: '16s', delay: '-8s', color: 'var(--sales-gold)' },
  { cx: 760, cy: 720, r: 3.5, dur: '20s', delay: '-2s', color: 'var(--sales-emerald)' },
  { cx: 960, cy: 640, r: 2.5, dur: '15s', delay: '-10s', color: 'var(--sales-teal)' },
  { cx: 1180, cy: 690, r: 3, dur: '17s', delay: '-6s', color: 'var(--sales-gold)' },
  { cx: 1340, cy: 610, r: 2, dur: '13s', delay: '-3s', color: 'var(--sales-emerald)' },
]

const CHEVRONS = [
  { x: 210, y: 780, dur: '19s', delay: '-2s' },
  { x: 640, y: 810, dur: '22s', delay: '-9s' },
  { x: 1090, y: 760, dur: '17s', delay: '-5s' },
  { x: 1320, y: 820, dur: '24s', delay: '-12s' },
]

/**
 * Purely decorative, full-viewport animated sales-intelligence backdrop.
 * Renders drifting revenue auroras, sweeping light beams, rotating analytics
 * rings, financial grid lines, candlestick silhouettes, rising growth chevrons,
 * and glowing trend waves. No data or logic.
 */
function SalesBackground() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="sales-bg" aria-hidden="true">
      <div className="sales-bg-spotlight" />

      <div className="sales-orb sales-orb--emerald" />
      <div className="sales-orb sales-orb--teal" />
      <div className="sales-orb sales-orb--gold" />

      {/* Sweeping diagonal aurora beams */}
      <div className="sales-beam sales-beam--one" />
      <div className="sales-beam sales-beam--two" />

      <div className="sales-grid-plane" />

      <svg
        className="sales-bg-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bgWaveEmerald" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--sales-emerald)" stopOpacity="0" />
            <stop offset="40%" stopColor="var(--sales-emerald)" stopOpacity="0.32" />
            <stop offset="80%" stopColor="var(--sales-teal)" stopOpacity="0.54" />
            <stop offset="100%" stopColor="var(--sales-emerald)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bgWaveGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--sales-gold)" stopOpacity="0" />
            <stop offset="35%" stopColor="var(--sales-teal)" stopOpacity="0.3" />
            <stop offset="75%" stopColor="var(--sales-gold)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--sales-gold)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bgBarFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--sales-emerald)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="var(--sales-emerald)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Rotating analytics radar rings */}
        <g className="sales-bg-rings" opacity="0.22">
          <circle
            cx="1240"
            cy="190"
            r="130"
            fill="none"
            stroke="var(--sales-emerald)"
            strokeWidth="1.2"
            strokeDasharray="10 14"
            className={reducedMotion ? '' : 'sales-ring-spin'}
          />
          <circle
            cx="1240"
            cy="190"
            r="90"
            fill="none"
            stroke="var(--sales-gold)"
            strokeWidth="1"
            strokeDasharray="4 10"
            className={reducedMotion ? '' : 'sales-ring-spin-reverse'}
          />
          <circle
            cx="180"
            cy="240"
            r="95"
            fill="none"
            stroke="var(--sales-teal)"
            strokeWidth="1"
            strokeDasharray="8 12"
            className={reducedMotion ? '' : 'sales-ring-spin-reverse'}
          />
        </g>

        {/* Candlestick / volume bar silhouettes */}
        <g className="sales-bg-bars">
          {BARS.map((bar, idx) => (
            <g
              key={idx}
              className={reducedMotion ? '' : 'sales-bg-bar'}
              style={{ animationDelay: bar.delay }}
            >
              <line
                x1={bar.x + 12}
                y1={900 - bar.h - bar.wick}
                x2={bar.x + 12}
                y2={900 - bar.h + 12}
                stroke="var(--sales-emerald)"
                strokeWidth="1.5"
                opacity="0.35"
              />
              <rect
                x={bar.x}
                y={900 - bar.h}
                width="24"
                height={bar.h}
                rx="4"
                fill="url(#bgBarFill)"
              />
              <rect
                x={bar.x}
                y={900 - bar.h}
                width="24"
                height="3"
                rx="1.5"
                fill="var(--sales-emerald)"
                opacity="0.5"
              />
            </g>
          ))}
        </g>

        <path
          d="M-40,690 C180,640 280,740 480,620 C680,500 840,590 1040,450 C1220,320 1340,380 1480,250"
          fill="none"
          stroke="url(#bgWaveEmerald)"
          strokeWidth="2.5"
          className={reducedMotion ? '' : 'sales-bg-wave'}
        />
        <path
          d="M-40,760 C210,720 340,630 560,670 C780,710 920,520 1120,490 C1280,465 1380,350 1480,310"
          fill="none"
          stroke="url(#bgWaveGold)"
          strokeWidth="2"
          strokeDasharray="8 8"
          className={reducedMotion ? '' : 'sales-bg-wave-dashed'}
        />

        {/* Rising upward sales growth chevrons */}
        {!reducedMotion &&
          CHEVRONS.map((c, idx) => (
            <path
              key={idx}
              d={`M${c.x - 10},${c.y} L${c.x},${c.y - 10} L${c.x + 10},${c.y}`}
              fill="none"
              stroke="var(--sales-emerald)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sales-bg-chevron"
              style={{ animationDuration: c.dur, animationDelay: c.delay }}
            />
          ))}

        {!reducedMotion &&
          PARTICLES.map((p, idx) => (
            <circle
              key={idx}
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill={p.color}
              opacity="0.45"
              className="sales-bg-particle"
              style={{ animationDuration: p.dur, animationDelay: p.delay }}
            />
          ))}
      </svg>
    </div>
  )
}

export default SalesBackground
