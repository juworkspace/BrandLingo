import { BookOpen, ChartNoAxesColumnIncreasing } from 'lucide-react'
import { DistributionChart } from '../components/DistributionChart'
import { ExternalLink, PageIntro } from '../components/ui'
import { dictionary } from '../data/dictionary'
import { slogans } from '../data/slogans'
import { sources } from '../data/sources'
import { attestationCount, broaderVerbs, distributions, serviceVerbs, sloganBrandCount } from '../utils/research'

const views = [
  { url: '#/research', id: '', title: 'Findings' },
  { url: '#/research/methodology', id: 'methodology', title: 'Methodology' },
  { url: '#/research/sources', id: 'sources', title: 'Sources' },
]

function Findings() {
  return <>
    <div className="research-summary">
      <div><strong>{dictionary.length + slogans.length}</strong><span>items in the core sample</span></div>
      <p>The study codes {dictionary.length} lexical senses and {slogans.length} slogans. {attestationCount} Hansard contexts illustrate existing lexical entries and are excluded from the counts.</p>
    </div>
    <p className="chart-instruction">Select a category in any chart to find its examples.</p>
    <div className="charts">
      <DistributionChart id="words" title="Word classes" rows={distributions.words} total={dictionary.length} note="One selected dictionary sense per brand name." />
      <DistributionChart id="forms" title="Slogan grammar" rows={distributions.forms} total={slogans.length} note="One primary grammatical form per slogan." />
      <DistributionChart id="features" title="Secondary slogan features" rows={distributions.features} total={slogans.length} note="Codes can overlap. Each share uses the full slogan group as its denominator." />
    </div>
    <section className="research-interpretation">
      <div><ChartNoAxesColumnIncreasing size={27} /><h2>What the sample shows</h2></div>
      <div>
        <p>{serviceVerbs.length} verbs remain tied to the named product or service. {broaderVerbs.length} describe a wider activity. The distinction shows that a change of word class can occur with or without broader reference.</p>
        <p>The slogans use statements, commands, phrases, a question and a standalone reason clause. A declarative can encourage, and an imperative can address the audience with an implicit subject. Explicit first- or second-person wording is only one measure of how slogans address people.</p>
        <a className="text-link" href="#/research/methodology">Read the method and limitations</a>
      </div>
    </section>
  </>
}

function Methodology() {
  return <div className="method-grid">
    <aside className="method-aside"><BookOpen size={28} /><h2>The research question</h2><p>How do brand names acquire ordinary grammatical and semantic uses, and how does that process differ from the way slogans use English?</p><a className="text-link" href="#/research">See the findings</a></aside>
    <div className="method-body">
      <section><h2>Research aim</h2><p>Describe the linguistic mechanisms behind commercial names and slogans, examine the evidence for lexical influence in modern English, and make the analysis accessible through BrandLingo.</p></section>
      <section><h2>Data selection</h2><p>The purposive sample comprises {dictionary.length + slogans.length} items. The {dictionary.length} lexical items were selected for an identifiable commercial association, a Cambridge Dictionary entry and a grammatical or semantic feature suitable for analysis. The {slogans.length} slogans come from corporate materials and represent {sloganBrandCount} brands. Three McDonald’s campaigns provide examples of different grammatical choices within one brand.</p><p>The {attestationCount} additional Hansard excerpts illustrate recorded uses of <i>googled</i>, <i>hoovered up</i> and <i>band-aid solution</i> in British parliamentary debate. They are contexts for entries already in the sample.</p></section>
      <section><h2>Research methods</h2><p>Descriptive, morphological, syntactic, semantic, lexicographic and pragmatic analysis is combined with descriptive statistics. Dictionary meanings are paraphrased. Constructed sentences illustrate grammar and are labelled distinctly from attested parliamentary quotations. Corporate material documents campaign wording and its brand association.</p></section>
      <section><h2>Classification criteria</h2>
        <h3>Lexical items</h3><p>Each item is coded once by the grammatical class of its selected sense. Scope is recorded independently. The coding considers service-specific and broader activity uses, count and material or collective readings, and figurative transfer. A product-denoting use alone leaves legal trademark status undetermined.</p>
        <h3>Slogans</h3><p>Each slogan has one primary grammatical form. KitKat’s two commands belong to one slogan. Explicit personal reference requires an overt first- or second-person pronoun. Marked written form requires spelling or orthography beyond ordinary capitalisation. Parallel repetition requires a recurring grammatical opening. Multiple secondary codes can apply to the same slogan.</p>
        <h3>Percentages</h3><p>Divide each count by the size of its own group and multiply by 100. The site displays percentages to one decimal place. The same denominator applies to every secondary slogan feature.</p>
      </section>
      <section><h2>Research limitations</h2><p>The examples were chosen for linguistic relevance and coded by one analyst. The sample supports description of these examples. The study provides no population-wide frequencies, measures of coder agreement, chronology of lexical adoption or data on audience response. The written evidence alone does not establish pronunciation.</p><a className="text-link" href="#/research/sources">Read the sources</a></section>
    </div>
  </div>
}

function Sources() {
  return <section className="bibliography" aria-labelledby="bibliography-title">
    <div className="bibliography-intro">
      <h2 id="bibliography-title">Works cited</h2>
      <p>The term paper’s bibliography includes dictionary entries, campaign material, parliamentary transcripts and research on language and branding.</p>
      <p><ExternalLink href={`${import.meta.env.BASE_URL}visual-credits.txt`}>Visual credits</ExternalLink></p>
    </div>
    <ol className="bibliography-list">
      {sources.map((source) => <li key={source.id} value={source.id}>
        <div>{source.url ? <ExternalLink href={source.url}>{source.citation}</ExternalLink> : source.citation}</div>
        {source.links?.map((link) => <div className="bibliography-extra" key={link.url}><ExternalLink href={link.url}>{link.label}</ExternalLink></div>)}
      </li>)}
    </ol>
  </section>
}

export default function Research({ view }: { view: string }) {
  return <>
    <PageIntro title="Research" description="Explore how the evidence was selected, classified and interpreted." />
    <div className="container research-content">
      <nav className="research-nav" aria-label="Research sections">
        {views.map(({ url, id, title }) => <a href={url} key={id} aria-current={view === id ? 'page' : undefined}>{title}</a>)}
      </nav>
      {view === 'methodology' ? <Methodology /> : view === 'sources' ? <Sources /> : <Findings />}
    </div>
  </>
}
