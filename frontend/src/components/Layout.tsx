import { useRef, type PointerEvent } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import SalesBackground from './SalesBackground'
import ThemeBulbPull from './ThemeBulbPull'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'nav-link nav-link--active' : 'nav-link'
}

function Layout() {
  const shellRef = useRef<HTMLDivElement | null>(null)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = shellRef.current
    if (!el) return
    el.style.setProperty('--mouse-x', `${event.clientX}px`)
    el.style.setProperty('--mouse-y', `${event.clientY}px`)
  }

  return (
    <div ref={shellRef} className="app-shell" onPointerMove={handlePointerMove}>
      <SalesBackground />
      <nav className="topbar">
        <div className="brand">
          <span className="brand-pulse" aria-hidden="true" />
          <span className="brand-mark">SalesTech</span>
        </div>
        <div className="nav-links">
          <NavLink to="/" end className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/analytics" className={navLinkClass}>
            Analytics Chat
          </NavLink>
        </div>
        <ThemeBulbPull />
      </nav>
      <Outlet />
    </div>
  )
}

export default Layout
