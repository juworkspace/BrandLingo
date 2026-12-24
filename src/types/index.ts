export const wordClasses = ['Noun', 'Verb', 'Adjective'] as const
export const scopes = ['Product or service-specific', 'Broader activity', 'Count reading', 'Material reading', 'Collective reading', 'Figurative extension'] as const
export const mechanisms = ['Conversion', 'Semantic broadening', 'Product-denoting use', 'Figurative extension'] as const
export const sloganForms = ['Declarative', 'Imperative', 'Non-clausal phrase', 'Interrogative', 'Subordinate clause'] as const
export const sloganFeatures = ['Explicit personal reference', 'Marked written form', 'Parallel repetition'] as const

export type WordClass = typeof wordClasses[number]
export type Scope = typeof scopes[number]
export type Mechanism = typeof mechanisms[number]
export type SloganForm = typeof sloganForms[number]
export type SloganFeature = typeof sloganFeatures[number]

export interface LexicalEntry {
  id: string
  brand: string
  association: string
  wordClass: WordClass
  meaning: string
  mechanisms: readonly Mechanism[]
  scope: Scope
  example: string
  explanation: string
  source: number
  additionalSources?: readonly number[]
  note?: string
  attestation?: { quote: string; context: string; source: number }
}

export interface Annotation {
  text: string
  label: string
  detail: string
  feature?: SloganFeature
}

export interface SloganEntry {
  id: string
  brand: string
  text: string
  form: SloganForm
  grammar: string
  semantics: string
  interpretation: string
  explanation: string
  annotations: readonly Annotation[]
  source: number
}

export interface Source {
  id: number
  citation: string
  url?: string
  links?: readonly { label: string; url: string }[]
}

export interface Question {
  id: string
  type: string
  prompt: string
  options: readonly string[]
  answer: string
  explanation: string
  review: { label: string; href: string }
}
