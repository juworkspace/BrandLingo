import { Menu, X } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'

export const nav = [
  { path: '', label: 'Home' },
  { path: 'dictionary', label: 'Brand Dictionary' },
  { path: 'slogans', label: 'Slogan Lab' },
  { path: 'research', label: 'Research' },
  { path: 'challenge', label: 'Language Challenge' },
]

function Wordmark() {
  return <a className="wordmark" href="#/" aria-label="BrandLingo home">
    <span className="wordmark-symbol" aria-hidden="true">B<span>·</span></span>
    <span>Brand<span className="wordmark-accent">Lingo</span></span>
  </a>
}

export function Shell({ page, children }: { page: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  return <>
    <a className="skip-link" href="#main-content" onClick={(event) => {
      event.preventDefault()
      const main = document.getElementById('main-content')
      main?.focus()
      main?.scrollIntoView()
    }}>Skip to content</a>
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="container header-inner">
        <div onClick={() => setOpen(false)}><Wordmark /></div>
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />} <span>{open ? 'Close' : 'Menu'}</span>
        </button>
        <nav aria-label="Main navigation" className={open ? 'site-nav is-open' : 'site-nav'} id="site-menu">
          {nav.map(({ path, label }) => <a key={path} href={`#/${path}`} aria-current={page === path ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="container footer-inner">
        <div><Wordmark /><p>A companion to <i>The linguistic influence of branding in modern English.</i></p></div>
        <nav aria-label="Research resources">
          <a href="#/research/methodology">Methodology</a>
          <a href="#/research/sources">Sources</a>
        </nav>
      </div>
    </footer>
  </>
}
