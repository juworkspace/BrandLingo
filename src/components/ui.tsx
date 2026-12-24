import { ChevronDown, Link2, Search, SlidersHorizontal } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { sourceById } from '../data/sources'

export function PageIntro({ title, description, aside }: { title: string; description: string; aside?: ReactNode }) {
  return <header className="page-intro">
    <div className="container page-intro-inner">
      <div><h1>{title}</h1><p>{description}</p></div>
      {aside}
    </div>
  </header>
}

export function FilterSelect({ label, value, options, defaultLabel, onChange }: {
  label: string
  value: string
  options: readonly (string | { value: string; label: string })[]
  defaultLabel?: string
  onChange: (value: string) => void
}) {
  const id = useId()
  return <div className="select-field">
    <label htmlFor={id}>{label}</label>
    <span className="select-control">
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {defaultLabel && <option value="">{defaultLabel}</option>}
        {options.map((option) => typeof option === 'string'
          ? <option key={option}>{option}</option>
          : <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <ChevronDown size={17} />
    </span>
  </div>
}

export function SearchBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="search-field">
    <Search size={20} />
    <span className="sr-only">Search dictionary</span>
    <input type="search" placeholder="Search the dictionary" value={value} onChange={(event) => onChange(event.target.value)} />
  </label>
}

export function FilterStatus({ count, total, label, active, onReset }: {
  count: number; total: number; label: string; active: boolean; onReset: () => void
}) {
  return <div className="filter-status">
    <p role="status">{count} of {total} {label}</p>
    <button type="button" className="plain-button" disabled={!active} onClick={onReset}><SlidersHorizontal size={16} /> Reset filters</button>
  </div>
}

export function EmptyResults({ onReset }: { onReset: () => void }) {
  return <div className="empty-results">
    <Search size={30} />
    <h2>No matching entries</h2>
    <p>Try a different search or clear the filters.</p>
    <button type="button" className="button button-dark" onClick={onReset}>Reset filters</button>
  </div>
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="external-link" href={href} target="_blank" rel="noreferrer">
    <span>{children}<span className="sr-only"> (opens in a new tab)</span></span>
    <Link2 size={16} aria-hidden="true" />
  </a>
}

export function SourceLinks({ ids }: { ids: readonly number[] }) {
  return <ul className="source-links">
    {ids.flatMap((id) => {
      const source = sourceById.get(id)
      if (!source) return []
      return [
        <li key={id}>{source.url ? <ExternalLink href={source.url}>{source.citation}</ExternalLink> : source.citation}</li>,
        ...(source.links ?? []).map((link) => <li key={link.url}><ExternalLink href={link.url}>{link.label}</ExternalLink></li>),
      ]
    })}
  </ul>
}
