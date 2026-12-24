import type { SloganEntry, SloganFeature } from '../types'

export const slogans: readonly SloganEntry[] = [
  {
    id: 'just-do-it', brand: 'Nike', text: 'Just Do It', form: 'Imperative', source: 23,
    grammar: 'An imperative with the bare verb “do,” the adverb “just” and the object pronoun “it.” The addressee is the understood subject.',
    semantics: '“Just” can express emphasis or restriction. The general verb and unspecified “it” leave the action open.',
    interpretation: 'The directive can be read as encouragement to act. A campaign image or the audience’s situation can supply the action.',
    explanation: 'The object pronoun is third person, so the slogan receives no explicit personal-reference code. The grammatical addressee is implicit.',
    annotations: [
      { text: 'Just', label: 'Emphasis', detail: 'The adverb narrows or emphasises the instruction.' },
      { text: 'It', label: 'Open reference', detail: 'The object can refer to different actions in different contexts.' },
    ],
  },
  {
    id: 'think-different', brand: 'Apple', text: 'Think Different', form: 'Imperative', source: 24,
    grammar: 'An imperative headed by the bare verb “think,” with an understood addressee.',
    semantics: '“Different” in this position can suggest a different way of thinking or thinking about different ideas.',
    interpretation: 'The wording can invite the audience to value unconventional ideas.',
    explanation: 'A conventional way to state manner would use “differently.” The unexpected choice concerns syntax and lexical selection. Its spelling is ordinary, so the slogan receives no marked-written-form code.',
    annotations: [{ text: 'Different', label: 'Unexpected word choice', detail: 'The adjective form invites more than one reading after “think.”' }],
  },
  {
    id: 'because-youre-worth-it', brand: 'L’Oréal', text: 'Because You’re Worth It', form: 'Subordinate clause', source: 25,
    grammar: '“Because” introduces a subordinate reason clause. The main clause is left implicit.',
    semantics: '“You’re” makes second-person reference explicit. “Worth” puts the evaluation on the addressee.',
    interpretation: 'The reason can be read as a justification for choosing a product or investing in self-care.',
    explanation: 'The study codes the documented second-person version. The brand’s earlier first-person wording is a campaign variant outside the sample.',
    annotations: [
      { text: 'Because', label: 'Reason marker', detail: 'Introduces a clause that gives a reason for an implicit action.' },
      { text: 'You’re', label: 'Second person', detail: 'The contraction contains “you,” an explicit reference to the addressee.', feature: 'Explicit personal reference' },
      { text: 'Worth', label: 'Evaluation', detail: 'The wording evaluates the addressee’s worth.' },
    ],
  },
  {
    id: 'im-lovin-it', brand: 'McDonald’s', text: 'I’m Lovin’ It', form: 'Declarative', source: 26,
    grammar: 'A first-person declarative with the present progressive “I’m lovin’” and the object “it.”',
    semantics: 'The verb expresses enjoyment. “It” leaves the object of enjoyment dependent on context.',
    interpretation: 'The slogan can be read as the voice of an imagined consumer reporting current enjoyment.',
    explanation: 'The apostrophe evokes an informal /n/ ending in place of /ŋ/. The overt “I” and the colloquial spelling supply two separate secondary codes.',
    annotations: [
      { text: 'I’m', label: 'First person', detail: 'The contracted subject and auxiliary introduce a first-person voice.', feature: 'Explicit personal reference' },
      { text: 'Lovin’', label: 'Colloquial spelling', detail: 'The written form represents an informal final /n/.', feature: 'Marked written form' },
    ],
  },
  {
    id: 'have-a-break', brand: 'KitKat', text: 'Have a break, have a KitKat', form: 'Imperative', source: 27,
    grammar: 'Two parallel imperatives share the opening “have a.” Together they form one documented slogan.',
    semantics: 'The objects move from an ordinary pause to a named product.',
    interpretation: 'The repeated frame places the product alongside the idea of taking a break.',
    explanation: 'The repeated verb and article meet the study’s narrow definition of parallel repetition. The product name also contains two initial /k/ sounds in its two elements.',
    annotations: [{ text: 'have a', label: 'Parallel repetition', detail: 'Both commands use the same verb-and-article opening.', feature: 'Parallel repetition' }],
  },
  {
    id: 'gives-you-wiiings', brand: 'Red Bull', text: 'Red Bull gives you wiiings', form: 'Declarative', source: 28,
    grammar: 'A declarative with a commercial subject, “gives,” recipient “you” and the object “wiiings.”',
    semantics: 'Wings supply a figurative image of energy or greater capability. The written vowel is extended.',
    interpretation: 'The phrase frames the product as something that could help the addressee feel more capable.',
    explanation: 'The pronoun and spelling support two independent codes. The repeated letter is visible in the written data. The study did not measure pronunciation or physiological effects.',
    annotations: [
      { text: 'you', label: 'Second person', detail: 'The recipient explicitly addresses the audience.', feature: 'Explicit personal reference' },
      { text: 'wiiings', label: 'Extended spelling', detail: 'Repeated “i” marks the word graphically and draws attention to the wing metaphor.', feature: 'Marked written form' },
    ],
  },
  {
    id: 'a-diamond-is-forever', brand: 'De Beers', text: 'A Diamond Is Forever', form: 'Declarative', source: 29,
    grammar: 'A declarative with the singular subject “a diamond” and the copular verb “is.”',
    semantics: 'The indefinite article presents a representative member of a class. “Forever” evokes permanence.',
    interpretation: 'The claim can associate the durability of a diamond with an enduring relationship.',
    explanation: 'The slogan uses a general statement to carry the association. The wording alone provides no evidence of how audiences responded.',
    annotations: [{ text: 'Forever', label: 'Permanence', detail: 'An expression of duration supports the relationship reading.' }],
  },
  {
    id: 'impossible-is-nothing', brand: 'adidas', text: 'Impossible Is Nothing', form: 'Declarative', source: 30,
    grammar: 'A declarative copular clause. The finite verb “is” links “Impossible” and “Nothing.”',
    semantics: 'The initial position foregrounds the concept of impossibility before the wording dismisses it.',
    interpretation: 'The reversal can function as encouragement and can fit different sporting situations.',
    explanation: 'A familiar expression of the idea starts with “nothing.” The altered ordering changes emphasis while the finite verb supports the declarative classification.',
    annotations: [
      { text: 'Impossible', label: 'Foregrounding', detail: 'The concept of impossibility appears before its familiar counterpart “nothing.”' },
      { text: 'Nothing', label: 'Rhetorical reversal', detail: 'The expected opening is moved to the end of the clause.' },
    ],
  },
  {
    id: 'finger-lickin-good', brand: 'KFC', text: 'Finger Lickin’ Good', form: 'Non-clausal phrase', source: 31,
    grammar: 'An evaluative phrase built around “good.” The selected wording contains no finite verb.',
    semantics: 'The expression invokes a physical response to enjoyable food, and “lickin’” evokes colloquial speech.',
    interpretation: 'The physical image can suggest that the food is particularly enjoyable.',
    explanation: 'The study codes the standalone phrase. A campaign variant that begins with “it is” forms a different unit and is outside the sample.',
    annotations: [
      { text: 'Lickin’', label: 'Colloquial spelling', detail: 'The apostrophe marks the informal written representation of the ending.', feature: 'Marked written form' },
      { text: 'Good', label: 'Evaluation', detail: 'The adjective supplies the explicit evaluation.' },
    ],
  },
  {
    id: 'ultimate-driving-machine', brand: 'BMW', text: 'The Ultimate Driving Machine', form: 'Non-clausal phrase', source: 32,
    grammar: 'A noun phrase with the definite article, modifiers and the head noun “machine.” It contains no finite verb.',
    semantics: '“Driving” specifies a function, and “ultimate” presents an evaluation at the top of an implied scale.',
    interpretation: 'The phrase can position the car as an outstanding example of a vehicle designed for driving.',
    explanation: 'The construction can label a vehicle shown in an advertisement without forming a complete proposition. The evaluation is promotional wording.',
    annotations: [
      { text: 'Ultimate', label: 'Evaluation', detail: 'The modifier suggests an upper limit on a scale of quality.' },
      { text: 'Machine', label: 'Noun phrase head', detail: 'The other words specify and evaluate this central noun.' },
    ],
  },
  {
    id: 'deserve-a-break', brand: 'McDonald’s', text: 'You Deserve a Break Today', form: 'Declarative', source: 26,
    grammar: 'A declarative with the subject “you,” the finite verb “deserve” and the time adverb “today.”',
    semantics: '“Deserve” suggests entitlement to a pause or reward. “Today” makes the timing immediate.',
    interpretation: 'Direct address can frame taking a break as something the addressee has earned.',
    explanation: 'The overt second-person subject supplies the personal-reference code. The construction remains a statement even when it implicitly encourages an action.',
    annotations: [
      { text: 'You', label: 'Second person', detail: 'The explicit subject directly addresses the audience.', feature: 'Explicit personal reference' },
      { text: 'Deserve', label: 'Entitlement', detail: 'The verb frames the break as something earned.' },
      { text: 'Today', label: 'Immediacy', detail: 'The time adverb places the proposed break in the present day.' },
    ],
  },
  {
    id: 'did-somebody-say', brand: 'McDonald’s', text: 'Did Somebody Say McDonald’s?', form: 'Interrogative', source: 26,
    grammar: 'The auxiliary “did” precedes the subject “somebody,” forming a main-clause question.',
    semantics: '“Somebody” is indefinite. The brand name is the object of “say.”',
    interpretation: 'The question can stage a moment of dialogue and invite an imagined response.',
    explanation: 'The question form and its rhetorical reading are distinct. The indefinite subject supplies no explicit first- or second-person reference.',
    annotations: [
      { text: 'Did', label: 'Question auxiliary', detail: 'The auxiliary occurs before the subject.' },
      { text: 'Somebody', label: 'Indefinite subject', detail: 'The subject leaves the identity of the speaker open.' },
    ],
  },
]

export function hasFeature(slogan: SloganEntry, feature: SloganFeature) {
  return slogan.annotations.some((annotation) => annotation.feature === feature)
}
