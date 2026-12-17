import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { site } from '../../data/site.js'

// The site shell, wrapped around every public route by src/app/router.jsx.
// It places the active page with <Outlet />, so `children` are ignored — the
// console.error exists because React treats that misuse as legal and the page
// would otherwise just go silently blank.
export default function Layout({ children }) {
  const { pathname, search } = useLocation()
  const isInitialMount = useRef(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    // One canonical URL per route, so search engines index under the published
    // address instead of the preview one.
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `${site.url}${pathname}`)
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    if (typeof window.ym === 'function') {
      window.ym(114999923, 'hit', window.location.href)
    }
  }, [pathname, search])

  if (children) {
    console.error('[FOTBO_CONTRACT] A page rendered <Layout>. router.jsx already wraps every route in it.')
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
