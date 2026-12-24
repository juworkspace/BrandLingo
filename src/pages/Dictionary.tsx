import { useState } from 'react'
import { BookOpen, Quote } from 'lucide-react'
import { BrandLogo } from '../components/BrandLogo'
import { EmptyResults, FilterSelect, FilterStatus, PageIntro, SearchBox, SourceLinks } from '../components/ui'
import { dictionary } from '../data/dictionary'
import { mechanisms, scopes, wordClasses, type LexicalEntry } from '../types'

const sorting = [
  { value: 'study', label: 'Study order' },
  { value: 'az', label: 'Brand name A–Z' },
  { value: 'za', label: 'Brand name Z–A' },
]

function simplify(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

function EntryCard({ entry }: { entry: LexicalEntry }) {
  return <article className="entry-card" data-class={entry.wordClass.toLowerCase()}>
    <div className="entry-card-meta"><span className="pill">{entry.wordClass}</span>{entry.attestation && <span className="attested-label"><Quote size={14} /> Hansard</span>}</div>
    <h2><a href={`#/dictionary/${entry.id}`}><span className="brand-name">{entry.brand}<BrandLogo brand={entry.brand} /></span></a></h2>
    <p>{entry.meaning}</p>
    <div className="entry-card-scope">{entry.scope}</div>
  </article>
}

function DictionaryDetail({ entry }: { entry: LexicalEntry }) {
  return <>
    <header className="detail-hero dictionary-detail" data-class={entry.wordClass.toLowerCase()}>
      <div className="container">
        <a href="#/dictionary" className="back-link">Back to Brand Dictionary</a>
        <div className="detail-title"><h1 className="brand-name">{entry.brand}<BrandLogo brand={entry.brand} /></h1><span className="pill">{entry.wordClass}</span></div>
        <p>{entry.meaning}</p>
      </div>
    </header>
    <div className="container detail-grid">
      <div className="analysis-content">
        <section>
          <h2>Linguistic analysis</h2>
          <p>{entry.explanation}</p>
          {entry.note && <p className="context-note">{entry.note}</p>}
        </section>
        <section className="constructed-example">
          <div className="eyebrow"><BookOpen size={16} /> Constructed grammar example</div>
          <p>{entry.example}</p>
        </section>
        {entry.attestation && <section className="attestation">
          <div className="eyebrow"><Quote size={16} /> Attested use · Hansard</div>
          <blockquote>“{entry.attestation.quote}”</blockquote>
          <p>{entry.attestation.context}</p>
          <SourceLinks ids={[entry.attestation.source]} />
        </section>}
      </div>
      <aside className="entry-facts">
        <h2>Entry profile</h2>
        <dl>
          <div><dt>Commercial association</dt><dd>{entry.association}</dd></div>
          <div><dt>Word class</dt><dd>{entry.wordClass}</dd></div>
          <div><dt>Linguistic mechanism{entry.mechanisms.length > 1 ? 's' : ''}</dt><dd>{entry.mechanisms.join(' · ')}</dd></div>
          <div><dt>Semantic scope</dt><dd>{entry.scope}</dd></div>
        </dl>
        <h3>Sources</h3>
        <SourceLinks ids={[entry.source, ...(entry.additionalSources ?? [])]} />
      </aside>
    </div>
  </>
}

function DictionaryList() {
  const [query, setQuery] = useState('')
  const [wordClass, setWordClass] = useState('')
  const [scope, setScope] = useState('')
  const [mechanism, setMechanism] = useState('')
  const [order, setOrder] = useState('study')
  const terms = simplify(query).split(' ').filter(Boolean)
  const results = dictionary.filter((entry) => {
    const searchable = simplify([
      entry.brand, entry.association, entry.meaning, entry.wordClass, entry.scope, ...entry.mechanisms,
      entry.example, entry.explanation, entry.attestation?.quote,
    ].join(' '))
    return terms.every((term) => searchable.includes(term))
      && (!wordClass || entry.wordClass === wordClass)
      && (!scope || entry.scope === scope)
      && (!mechanism || entry.mechanisms.some((value) => value === mechanism))
  })
  if (order !== 'study') results.sort((first, second) => (order === 'az' ? 1 : -1) * first.brand.localeCompare(second.brand, 'en'))
  function reset() {
    setQuery('')
    setWordClass('')
    setScope('')
    setMechanism('')
    setOrder('study')
  }

  return <>
    <PageIntro title="Brand Dictionary" description="See how commercial names take on grammatical roles and meanings in English." aside={<span className="intro-stat"><strong>{dictionary.length}</strong> lexical entries</span>} />
    <div className="container catalogue">
      <div className="filter-panel">
        <SearchBox value={query} onChange={setQuery} />
        <div className="filter-fields">
          <FilterSelect label="Word class" defaultLabel="All word classes" options={wordClasses} value={wordClass} onChange={setWordClass} />
          <FilterSelect label="Semantic scope" defaultLabel="All scopes" options={scopes} value={scope} onChange={setScope} />
          <FilterSelect label="Mechanism" defaultLabel="All mechanisms" options={mechanisms} value={mechanism} onChange={setMechanism} />
          <FilterSelect label="Sort by" options={sorting} value={order} onChange={setOrder} />
        </div>
      </div>
      <FilterStatus count={results.length} total={dictionary.length} label="entries" active={Boolean(query || wordClass || scope || mechanism || order !== 'study')} onReset={reset} />
      {results.length ? <div className="entry-grid">{results.map((entry) => <EntryCard key={entry.id} entry={entry} />)}</div> : <EmptyResults onReset={reset} />}
    </div>
  </>
}

export default function Dictionary({ detail }: { detail: string }) {
  if (!detail) return <DictionaryList />
  const entry = dictionary.find((item) => item.id === detail)
  return entry ? <DictionaryDetail entry={entry} /> : <PageIntro title="Entry unavailable" description="Browse the dictionary to find a lexical entry." aside={<a className="button button-dark" href="#/dictionary">Open the dictionary</a>} />
}
