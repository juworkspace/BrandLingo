import { useState } from 'react'
import { ScanText } from 'lucide-react'
import { BrandLogo } from '../components/BrandLogo'
import { AnnotatedSlogan } from '../components/AnnotatedSlogan'
import { EmptyResults, FilterSelect, FilterStatus, PageIntro, SourceLinks } from '../components/ui'
import { hasFeature, slogans } from '../data/slogans'
import { sloganFeatures, sloganForms, type SloganEntry, type SloganFeature } from '../types'

function SloganCard({ item }: { item: SloganEntry }) {
  const features = sloganFeatures.filter((feature) => hasFeature(item, feature))
  return <article className="slogan-card">
    <div className="slogan-card-label"><span className="brand-name">{item.brand}<BrandLogo brand={item.brand} /></span><span>{item.form}</span></div>
    <h2><a href={`#/slogans/${item.id}`}><span><AnnotatedSlogan item={item} /></span></a></h2>
    {features.length > 0 && <ul className="feature-list">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
  </article>
}

function SloganDetail({ item }: { item: SloganEntry }) {
  const [selected, setSelected] = useState(-1)
  const annotation = item.annotations[selected]
  const features = sloganFeatures.filter((feature) => hasFeature(item, feature))
  return <>
    <div className="slogan-stage">
      <div className="container slogan-stage-inner">
        <a href="#/slogans" className="back-link">Back to Slogan Lab</a>
        <div className="slogan-stage-grid">
          <div>
            <div className="stage-meta"><span className="brand-name">{item.brand}<BrandLogo brand={item.brand} /></span><span className="pill">{item.form}</span></div>
            <h1 aria-label={item.text}><AnnotatedSlogan item={item} selected={selected} onSelect={setSelected} /></h1>
            <p className="stage-instruction">Select an underlined word or phrase to see how it works.</p>
          </div>
          <aside className="annotation-panel" aria-label="Wording annotation" id="annotation-note" aria-live="polite">
            <div className="eyebrow"><ScanText size={17} /> Wording annotation</div>
            <h2>{annotation ? annotation.label : 'Choose a highlight'}</h2>
            <p>{annotation ? annotation.detail : 'Each highlight points to a specific choice in the original wording.'}</p>
          </aside>
        </div>
      </div>
    </div>
    <div className="container detail-grid">
      <div className="analysis-content">
        <section>
          <h2>Observable features</h2>
          <h3>Grammar</h3><p>{item.grammar}</p>
          <h3>Lexis and meaning</h3><p>{item.semantics}</p>
        </section>
        <section className="interpretation-box"><h2>Pragmatic interpretation</h2><p>{item.interpretation}</p></section>
        <section><h2>Why it’s coded this way</h2><p>{item.explanation}</p></section>
      </div>
      <aside className="entry-facts">
        <h2>Slogan profile</h2>
        <dl>
          <div><dt>Brand</dt><dd>{item.brand}</dd></div>
          <div><dt>Grammatical form</dt><dd>{item.form}</dd></div>
          <div><dt>Secondary codes</dt><dd>{features.length ? features.join(' · ') : 'None in the study’s coding scheme'}</dd></div>
        </dl>
        <h3>Campaign sources</h3>
        <SourceLinks ids={[item.source]} />
      </aside>
    </div>
  </>
}

function SloganList() {
  const [form, setForm] = useState('')
  const [feature, setFeature] = useState('')
  const results = slogans.filter((item) => (!form || item.form === form) && (!feature || hasFeature(item, feature as SloganFeature)))
  function reset() {
    setForm('')
    setFeature('')
  }
  return <>
    <PageIntro title="Slogan Lab" description="Read advertising lines closely. Trace the grammar, look for marked wording and consider how the message might be understood." aside={<span className="intro-stat"><strong>{slogans.length}</strong> annotated slogans</span>} />
    <div className="container catalogue">
      <div className="filter-panel slogan-filters">
        <div className="filter-fields">
          <FilterSelect label="Grammatical form" defaultLabel="All forms" options={sloganForms} value={form} onChange={setForm} />
          <FilterSelect label="Secondary feature" defaultLabel="All features" options={sloganFeatures} value={feature} onChange={setFeature} />
        </div>
        <a className="text-link" href="#/research/methodology">How slogans are coded</a>
      </div>
      <FilterStatus count={results.length} total={slogans.length} label="slogans" active={Boolean(form || feature)} onReset={reset} />
      {results.length ? <div className="slogan-grid">{results.map((item) => <SloganCard key={item.id} item={item} />)}</div> : <EmptyResults onReset={reset} />}
    </div>
  </>
}

export default function SloganLab({ detail }: { detail: string }) {
  if (!detail) return <SloganList />
  const item = slogans.find((entry) => entry.id === detail)
  return item ? <SloganDetail item={item} /> : <PageIntro title="Slogan unavailable" description="Browse the lab to find a slogan." aside={<a className="button button-dark" href="#/slogans">Open Slogan Lab</a>} />
}
