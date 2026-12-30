import { useEffect, useState } from 'react'

// Purely decorative animated sales-trend "horizon" spanning the full header
// width -- reinforces the sales-forecast theme with dual revenue/forecast
// waves, pulsing sales bars, peak milestone rings, and a travelling scan beam.
const PRIMARY_PATH =
  'M0,86 C50,70 90,96 140,80 C190,64 220,100 270,82 ' +
  'C320,64 360,92 410,70 C460,48 500,78 550,58 ' +
  'C600,38 640,66 690,48 C740,30 780,56 830,40 ' +
  'C880,24 920,46 970,32 C1010,20 1050,40 1100,24 ' +
  'C1130,14 1160,28 1200,16'

const SECONDARY_PATH =
  'M0,98 C70,84 120,106 180,90 C240,74 280,104 340,88 ' +
  'C400,72 450,94 510,76 C570,58 620,82 680,62 ' +
  'C740,44 790,70 850,54 C910,38 960,58 1020,42 ' +
  'C1080,28 1140,44 1200,30'

const MINI_BARS = [
  40, 95, 150, 205, 260, 315, 370, 425, 480, 535, 590, 645, 700, 755, 810, 865, 920, 975, 1030, 1085, 1140,
]

const MILESTONE_NODES = [
  { cx: 410, cy: 70, color: 'var(--sales-teal)', delay: '0s' },
  { cx: 690, cy: 48, color: 'var(--sales-emerald)', delay: '0.8s' },
  { cx: 970, cy: 32, color: 'var(--sales-gold)', delay: '1.6s' },
]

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

function TrendBackdrop() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="trend-backdrop" aria-hidden="true">
      {!reducedMotion && <div className="trend-scan-beam" />}
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="trendAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--sales-emerald)" stopOpacity="0.32" />
            <stop offset="65%" stopColor="var(--accent)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trendStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
            <stop offset="55%" stopColor="var(--sales-emerald)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--sales-gold)" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="trendSecondaryStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
            <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.58" />
            <stop offset="100%" stopColor="var(--sales-emerald)" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        <g opacity="0.24">
          {MINI_BARS.map((x, i) => {
            const h = 16 + ((i * 19) % 34) + Math.floor(i * 1.4)
            return (
              <rect
                key={x}
                x={x}
                y={120 - h}
                width="10"
                height={h}
                rx="3"
                fill="var(--accent)"
                className={reducedMotion ? '' : 'trend-mini-bar'}
                style={{ animationDelay: `${(i % 7) * 0.25}s` }}
              />
            )
          })}
        </g>

        <path d={`${PRIMARY_PATH} L1200,120 L0,120 Z`} fill="url(#trendAreaFill)" />

        <path
          className={reducedMotion ? '' : 'trend-backdrop-path-secondary'}
          d={SECONDARY_PATH}
          fill="none"
          stroke="url(#trendSecondaryStroke)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        <path
          className={reducedMotion ? '' : 'trend-backdrop-path'}
          d={PRIMARY_PATH}
          fill="none"
          stroke="url(#trendStroke)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Pulsing milestone rings along the sales horizon */}
        {!reducedMotion &&
          MILESTONE_NODES.map((node, i) => (
            <g key={i}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r="8"
                fill="none"
                stroke={node.color}
                strokeWidth="1.5"
                className="trend-milestone-ring"
                style={{ animationDelay: node.delay }}
              />
              <circle cx={node.cx} cy={node.cy} r="3" fill={node.color} opacity="0.9" />
            </g>
          ))}

        {!reducedMotion && (
          <g>
            <circle r="10" fill="var(--sales-emerald)" opacity="0.38" className="trend-backdrop-glow">
              <animateMotion dur="6.5s" repeatCount="indefinite" path={PRIMARY_PATH} rotate="auto" />
            </circle>
            <circle r="3.8" fill="var(--sales-emerald)">
              <animateMotion dur="6.5s" repeatCount="indefinite" path={PRIMARY_PATH} rotate="auto" />
            </circle>
            <circle r="6" fill="var(--sales-gold)" opacity="0.3" className="trend-backdrop-glow">
              <animateMotion dur="9s" begin="-3s" repeatCount="indefinite" path={SECONDARY_PATH} rotate="auto" />
            </circle>
            <circle r="2.6" fill="var(--sales-gold)">
              <animateMotion dur="9s" begin="-3s" repeatCount="indefinite" path={SECONDARY_PATH} rotate="auto" />
            </circle>
          </g>
        )}
      </svg>
    </div>
  )
}

export default TrendBackdrop
