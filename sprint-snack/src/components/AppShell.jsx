import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import BottomNav from './BottomNav.jsx'

export default function AppShell() {
  const { pathname } = useLocation()
  const focusMode = pathname.startsWith('/okt/')

  // Each screen starts at the top, like a native app.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Hopp til innhold
      </a>
      <main id="main" className={focusMode ? 'shell__main shell__main--focus' : 'shell__main'}>
        <Suspense
          fallback={
            <p className="loading" role="status">
              Laster …
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      {!focusMode && <BottomNav />}
    </div>
  )
}
