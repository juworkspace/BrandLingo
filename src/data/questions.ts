import { dictionary } from './dictionary'
import { slogans } from './slogans'
import { wordClasses, type Question } from '../types'

const entries = Object.fromEntries(dictionary.map((item) => [item.id, item]))
const campaigns = Object.fromEntries(slogans.map((item) => [item.id, item]))

function word(id: string, type: string, prompt: string, options: readonly string[], answer: string, explanation: string): Question {
  return { id: `word-${id}`, type, prompt, options, answer, explanation, review: { label: entries[id].brand, href: `#/dictionary/${id}` } }
}

function slogan(id: string, type: string, prompt: string, options: readonly string[], answer: string, explanation: string): Question {
  const item = campaigns[id]
  return { id: `slogan-${id}`, type, prompt: `“${item.text}” — ${prompt}`, options, answer, explanation, review: { label: item.text, href: `#/slogans/${id}` } }
}

const forms = ['Imperative', 'Declarative', 'Interrogative', 'Subordinate clause', 'Non-clausal phrase']

export const questions: readonly Question[] = [
  word('google', 'Word class', 'What is the word class of “googled” in “I googled a number of terms”?',
    wordClasses, entries.google.wordClass, '“Googled” takes past-tense inflection and a direct object. These features identify a verb in this Hansard passage.'),
  slogan('just-do-it', 'Grammatical form', 'How is the slogan formed?',
    forms, campaigns['just-do-it'].form, 'The bare verb “do” gives a directive with an understood addressee. “Just” adds emphasis or restriction.'),
  word('xerox', 'Semantic scope', 'Which feature sets the selected sense of “xerox” apart from the selected sense of “google”?',
    ['It is a count noun.', 'It can name the activity with equipment from other manufacturers.', 'It is limited to an abstract policy context.'],
    'It can name the activity with equipment from other manufacturers.',
    'Cambridge includes Xerox and other copiers in the selected copying sense. The selected sense of “google” specifies Google’s search service.'),
  slogan('im-lovin-it', 'Stylistic feature', 'What does the written form “Lovin’” evoke?',
    ['An informal pronunciation with final /n/.', 'A plural ending.', 'An explicitly formal pronunciation.'],
    'An informal pronunciation with final /n/.',
    'The apostrophe represents a colloquial ending in /n/ in place of /ŋ/. “I’m” also gives this slogan a separate personal-reference code.'),
  word('velcro', 'Match a characteristic', `Which description fits “Velcro” in this example? “${entries.velcro.example}”`,
    ['A verb for fastening', 'A count noun for a single fastening', 'A noun with a material reading'],
    'A noun with a material reading', 'In this example, “with Velcro” describes the material, with no article or count of individual fastenings.'),
  slogan('because-youre-worth-it', 'Grammatical form', 'What does “Because” introduce?',
    forms, campaigns['because-youre-worth-it'].form, '“Because” introduces a dependent reason clause. The surrounding context supplies a possible main clause.'),
  word('hoover', 'Semantic extension', 'How is “hoovered up” used in the Hansard passage about ticket bots?',
    ['As a literal reference to cleaning machines', 'As a figurative description of rapidly collecting tickets', 'As a noun for a manufacturer'],
    'As a figurative description of rapidly collecting tickets', 'The expression maps the image of collecting through suction onto bots acquiring tickets.'),
  slogan('have-a-break', 'Stylistic feature', 'Which secondary feature is coded for the repeated opening?',
    ['Marked written form', 'Explicit personal reference', 'Parallel repetition'],
    'Parallel repetition', 'The two commands share “have a” and vary the object. The campaign line is counted as a single imperative slogan.'),
  word('band-aid', 'Word class', 'What is the word class of “band-aid” in the selected sense of “a band-aid solution”?',
    wordClasses, entries['band-aid'].wordClass, 'Cambridge classifies this temporary-remedy sense as adjectival. It modifies “solution” and evaluates the remedy.'),
  slogan('think-different', 'Stylistic feature', 'Where does the unusual wording occur?',
    ['In the choice of “different” after “think”', 'In a repeated spelling of “think”', 'In an overt first-person subject'],
    'In the choice of “different” after “think”', '“Differently” is a conventional manner form. “Different” opens up alternative readings with ordinary spelling.'),
  word('skype', 'Lexical evidence', 'What does the continued dictionary entry for “skype” establish after the service retirement?',
    ['People still use the verb at the same rate.', 'The verb is recorded with a service-specific meaning.', 'The verb covers every kind of internet call.'],
    'The verb is recorded with a service-specific meaning.', 'A dictionary entry documents the lexical sense. Microsoft retired consumer Skype on 5 May 2025. The study gives no post-retirement usage estimate.'),
  slogan('gives-you-wiiings', 'Match a characteristic', 'Which pairing is supported by the wording?',
    ['“you” → parallel repetition', '“wiiings” → a measured change in pronunciation', '“you” → personal reference and “wiiings” → marked written form'],
    '“you” → personal reference and “wiiings” → marked written form',
    'The second-person pronoun and the extended written vowel are directly observable. The study permits both codes on one slogan.'),
  word('post-it', 'Word class', `How does “Post-it” function in this example? “${entries['post-it'].example}”`,
    wordClasses, entries['post-it'].wordClass, 'The article “a” introduces “Post-it” as the head of a noun phrase, even though the name looks like a short instruction.'),
  slogan('did-somebody-say', 'Grammatical form', 'Which form is signalled by “did” before “somebody”?',
    forms, campaigns['did-somebody-say'].form, 'The auxiliary comes before the subject in this main-clause question. The question can invite a response even when nobody is expected to answer aloud.'),
  word('photoshop', 'Linguistic mechanism', 'Which mechanism lets the name “Photoshop” function as a verb?',
    ['Pluralisation', 'Conversion', 'Parallel repetition'],
    'Conversion', 'The commercial name takes on a new grammatical category without an overt derivational affix. The ending in “photoshopped” is past-tense inflection.'),
  slogan('ultimate-driving-machine', 'Grammatical form', 'Which classification follows from the absence of a finite verb?',
    forms, campaigns['ultimate-driving-machine'].form, '“Machine” heads a noun phrase. “Driving” modifies it, and no word in the selected slogan functions as a finite verb.'),
  word('tupperware', 'Match a characteristic', `Which reading does “Tupperware” illustrate here? “${entries.tupperware.example}”`,
    ['Collective reading', 'Figurative remedy', 'Service-specific activity'],
    entries.tupperware.scope, 'The reference is to storage containers collectively, without singling out one container.'),
  slogan('a-diamond-is-forever', 'Pragmatic interpretation', 'Which reading is supported by the wording and its commercial context?',
    ['The source measured consumer beliefs.', 'The statement directly orders the reader to buy a diamond.', 'Physical durability can evoke an enduring relationship.'],
    'Physical durability can evoke an enduring relationship.', '“Forever” supplies the image of permanence. The slogan’s declarative form presents the association as a statement.'),
  word('frisbee', 'Semantic scope', 'Which construction supports the selected count reading of “Frisbee”?',
    [`“${entries.frisbee.example}”`, `“${entries.velcro.example}”`, `“${entries.tupperware.example}”`],
    `“${entries.frisbee.example}”`, 'The indefinite article and singular agreement identify one disc. “Two Frisbees” would count two individual objects.'),
  slogan('impossible-is-nothing', 'Grammatical form', 'What is its primary form despite its encouraging tone?',
    forms, campaigns['impossible-is-nothing'].form, 'The finite copula “is” links the two elements in a declarative clause. Its word order can offer encouragement.'),
  word('kleenex', 'Match a characteristic', 'What does substituting “a tissue” for “a Kleenex” demonstrate in the example sentence?',
    ['Both expressions fit a singular count-noun slot.', 'The name has become legally generic.', 'The name is being used as a verb.'],
    'Both expressions fit a singular count-noun slot.', 'The two expressions share a grammatical position. “Kleenex” also carries a commercial association.'),
  slogan('finger-lickin-good', 'Grammatical form', 'Why is the selected wording a non-clausal phrase?',
    ['It begins with an auxiliary.', 'It contains no finite verb.', 'It consists of two parallel commands.'],
    'It contains no finite verb.', '“Lickin’” is non-finite in this wording and “good” is an adjective. The table codes the standalone wording.'),
  word('jacuzzi', 'Semantic scope', 'What can be inferred from “a Jacuzzi” in the example about a hotel?',
    ['The manufacturer is independently identified.', 'The word refers to a mass of fastening material.', 'The speaker singles out one installation.'],
    'The speaker singles out one installation.', 'The indefinite article supports a count reading. The grammatical pattern alone leaves the manufacturer open.'),
  slogan('deserve-a-break', 'Stylistic feature', 'Which word triggers the explicit personal-reference code?',
    ['“Today”', '“You”', '“Break”'],
    '“You”', 'The subject explicitly names the addressee. “Today” supplies immediacy, while “deserve” suggests entitlement.'),
]
