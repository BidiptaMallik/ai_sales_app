import { useEffect, useRef, useState, type PointerEvent } from 'react'

const THEMES = [
  { id: 'emerald', label: 'Emerald' },
  { id: 'sapphire', label: 'Sapphire' },
  { id: 'amber', label: 'Amber' },
  { id: 'violet', label: 'Violet' },
  { id: 'crimson', label: 'Crimson' },
] as const

type ThemeId = (typeof THEMES)[number]['id']

const STORAGE_KEY = 'sales-ui-theme'

function getInitialTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (THEMES.some((theme) => theme.id === saved)) {
      return saved as ThemeId
    }
  } catch {
    // Ignore storage access errors
  }
  return 'emerald'
}

/**
 * Purely visual hanging rope & glowing bulb mounted to the main header bar.
 * Pulling (dragging down) or clicking cycles the page's color theme.
 */
function ThemeBulbPull() {
  const [themeIndex, setThemeIndex] = useState<number>(() => {
    const initial = getInitialTheme()
    return Math.max(
      0,
      THEMES.findIndex((t) => t.id === initial),
    )
  })
  const [pullOffset, setPullOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [flashing, setFlashing] = useState(false)

  const startYRef = useRef<number | null>(null)
  const draggedRef = useRef(false)

  const currentTheme = THEMES[themeIndex]

  useEffect(() => {
    if (currentTheme.id === 'emerald') {
      document.documentElement.removeAttribute('data-theme')
    } else {
      document.documentElement.setAttribute('data-theme', currentTheme.id)
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, currentTheme.id)
    } catch {
      // Ignore storage access errors
    }
  }, [currentTheme.id])

  function cycleTheme() {
    setThemeIndex((prev) => (prev + 1) % THEMES.length)
    setFlashing(true)
    window.setTimeout(() => setFlashing(false), 460)
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    startYRef.current = event.clientY
    draggedRef.current = false
    setIsDragging(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!isDragging || startYRef.current === null) return
    const delta = Math.max(0, Math.min(44, event.clientY - startYRef.current))
    if (delta > 6) {
      draggedRef.current = true
    }
    setPullOffset(delta)
  }

  function handlePointerUp() {
    if (!isDragging) return
    const shouldSwitch = !draggedRef.current || pullOffset >= 18
    setIsDragging(false)
    setPullOffset(0)
    startYRef.current = null
    if (shouldSwitch) {
      cycleTheme()
    }
  }

  const ropeHeight = 28 + pullOffset

  return (
    <div className={`bulb-hanger ${isDragging ? 'bulb-hanger--dragging' : ''}`}>
      <div className="bulb-mount" aria-hidden="true" />
      <button
        type="button"
        className={`bulb-pull-btn ${flashing ? 'bulb-pull-btn--flash' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            cycleTheme()
          }
        }}
        aria-label={`Pull bulb cord to switch color theme (current: ${currentTheme.label})`}
        title={`Pull or click to switch theme (${currentTheme.label})`}
      >
        <span className="bulb-rope" style={{ height: `${ropeHeight}px` }} aria-hidden="true" />
        <span className="bulb-socket" aria-hidden="true" />
        <span className="bulb-glass" aria-hidden="true">
          <svg viewBox="0 0 28 32" className="bulb-svg">
            <path
              d="M14 2C8.5 2 4 6.3 4 11.7c0 3.4 1.7 6.4 4.4 8.2.9.6 1.6 1.6 1.8 2.7l.3 1.4h7l.3-1.4c.2-1.1.9-2.1 1.8-2.7 2.7-1.8 4.4-4.8 4.4-8.2C24 6.3 19.5 2 14 2z"
              className="bulb-envelope"
            />
            <path d="M11 16c0-2.5 1.3-4.5 3-4.5s3 2 3 4.5" className="bulb-filament" />
          </svg>
        </span>
        <span className="bulb-tassel-cord" aria-hidden="true" />
        <span className="bulb-tassel-bead" aria-hidden="true" />
        <span className="bulb-theme-tag">{currentTheme.label}</span>
      </button>
    </div>
  )
}

export default ThemeBulbPull
