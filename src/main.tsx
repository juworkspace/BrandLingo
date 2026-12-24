import { StrictMode, Suspense, lazy, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-400-italic.css'
import '@fontsource/ubuntu/latin-500.css'
import '@fontsource/ubuntu/latin-700.css'
import { Shell, nav } from './layouts/Shell'
import { useHashRoute } from './hooks/useHashRoute'
import Home from './pages/Home'
import Dictionary from './pages/Dictionary'
import SloganLab from './pages/SloganLab'
import Challenge from './pages/Challenge'
import { PageIntro } from './components/ui'
import './styles/base.css'
import './styles/pages.css'

const Research = lazy(() => import('./pages/Research'))

function App() {
  const [page = '', detail = '', ...rest] = useHashRoute()
  const locationKey = [page, detail, ...rest].join('/')
  const previous = useRef(locationKey)

  useEffect(() => {
    const title = nav.find((item) => item.path === page)?.label
    document.title = !page ? 'BrandLingo — The Language Behind Brands' : `${title ?? 'Page unavailable'} | BrandLingo`
    if (previous.current !== locationKey) {
      previous.current = locationKey
      window.scrollTo(0, 0)
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
  }, [locationKey, page])

  let content = <PageIntro title="Page unavailable" description="Use the navigation to return to the study." aside={<a href="#/" className="button button-dark">Go home</a>} />
  if (!rest.length) {
    if (!page) content = <Home />
    if (page === 'dictionary') content = <Dictionary detail={detail} />
    if (page === 'slogans') content = <SloganLab detail={detail} />
    if (page === 'research' && ['', 'methodology', 'sources'].includes(detail)) content = <Research view={detail} />
    if (page === 'challenge' && !detail) content = <Challenge />
  }

  return <Shell key={locationKey} page={page}>
    <Suspense fallback={<p className="container loading" role="status">Loading research…</p>}>{content}</Suspense>
  </Shell>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
