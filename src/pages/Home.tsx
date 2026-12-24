import { BookOpen, ChartNoAxesColumnIncreasing, ScanText, Shapes } from 'lucide-react'
import { dictionary } from '../data/dictionary'
import { slogans } from '../data/slogans'
import { questions } from '../data/questions'
import { attestationCount, broaderVerbs, serviceVerbs, verbEntries } from '../utils/research'

const sections = [
  { path: 'dictionary', icon: BookOpen, title: 'Brand Dictionary', text: 'Compare how familiar names work as verbs, nouns and adjectives.', detail: `${dictionary.length} lexical entries`, tone: 'lime' },
  { path: 'slogans', icon: ScanText, title: 'Slogan Lab', text: 'Take apart commands, wordplay and the other choices that shape a slogan.', detail: `${slogans.length} annotated slogans`, tone: 'violet' },
  { path: 'research', icon: ChartNoAxesColumnIncreasing, title: 'Research', text: 'Explore the distributions and see which examples make up each category.', detail: 'Charts and methodology', tone: 'peach' },
  { path: 'challenge', icon: Shapes, title: 'Language Challenge', text: 'Apply the analysis yourself and get an explanation after each answer.', detail: `${questions.length} questions`, tone: 'pink' },
]

export default function Home() {
  return <>
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">An interactive study of modern English</p>
          <h1>The Language<br />Behind <em>Brands</em></h1>
          <p className="hero-description">Why do we <i>google</i> a question, and what makes “Think Different” an imperative? Explore how brand names enter English vocabulary and how slogans put its grammar to work.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="#/dictionary">Explore the dictionary</a>
            <a className="button button-ghost" href="#/slogans">Open Slogan Lab</a>
          </div>
        </div>
        <div className="specimen-board">
          <div className="specimen-heading">Language in use</div>
          <a className="specimen specimen-conversion" href="#/dictionary/google">
            <span className="specimen-meta">Conversion</span>
            <span className="specimen-text">Google <span className="specimen-arrow">→</span> <i>to google</i></span>
            <span className="specimen-note">A name takes on a verb’s grammar.</span>
          </a>
          <a className="specimen specimen-figurative" href="#/dictionary/band-aid">
            <span className="specimen-meta">Figurative extension</span>
            <span className="specimen-text">a <i>band-aid</i> solution</span>
          </a>
          <a className="specimen specimen-slogan" href="#/slogans/have-a-break">
            <span className="specimen-meta">Parallel repetition</span>
            <span className="specimen-text"><i>Have a</i> break,<br /><i>have a</i> KitKat</span>
          </a>
        </div>
      </div>
    </section>
    <div className="sample-strip">
      <div className="container sample-inner">
        <div><strong>{dictionary.length + slogans.length}</strong><span>items in the core sample</span></div>
        <div><strong>{dictionary.length}</strong><span>lexical entries</span></div>
        <div><strong>{slogans.length}</strong><span>advertising slogans</span></div>
        <a href="#/research/methodology">Research methodology</a>
      </div>
    </div>
    <section className="container home-sections">
      <div className="section-heading"><h2>Explore the study</h2><p>Read the examples, follow the evidence and try the analysis yourself.</p></div>
      <div className="home-grid">
        {sections.map(({ path, icon: Icon, title, text, detail, tone }) => <a className="section-card" href={`#/${path}`} key={path}>
          <div className="section-card-top"><span className={`section-icon ${tone}`}><Icon size={24} /></span></div>
          <h3>{title}</h3><p>{text}</p><span className="section-card-detail">{detail}</span>
        </a>)}
      </div>
    </section>
    <section className="container home-finding">
      <div>
        <p className="eyebrow">From the analysis</p>
        <h2>A new word class can keep an old reference.</h2>
        <p>{serviceVerbs.length} of the {verbEntries.length} verbs in the study retain a product- or service-specific meaning. The other {broaderVerbs.length} allow broader activity-related uses. Read the {attestationCount} Hansard excerpts to see how some of the lexical items work in public discourse.</p>
        <a className="text-link" href="#/research">Explore the findings</a>
      </div>
      <div className="finding-visual">
        <img src={`${import.meta.env.BASE_URL}images/search-and-copy.webp`} alt="A magnifying glass highlights a red dot beside three copies of a print" width={1200} height={600} loading="lazy" decoding="async" />
        <div className="finding-comparison">
          <div><span className="eyebrow">Service-specific</span><a href="#/dictionary/google">to google</a><p>Search using Google.</p></div>
          <div><span className="eyebrow">Broader activity</span><a href="#/dictionary/xerox">to xerox</a><p>Copy using a Xerox machine or another copier.</p></div>
        </div>
      </div>
    </section>
  </>
}
