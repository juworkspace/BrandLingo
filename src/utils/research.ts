import { dictionary } from '../data/dictionary'
import { hasFeature, slogans } from '../data/slogans'
import { sloganFeatures, sloganForms, wordClasses } from '../types'

export function percent(count: number, total: number) {
  return ((count / total) * 100).toFixed(1)
}

export interface ExampleLink {
  label: string
  context?: string
  href: string
}

export interface DistributionRow {
  label: string
  examples: ExampleLink[]
}

function lexicalRows(): DistributionRow[] {
  return wordClasses.map((wordClass) => ({
    label: `${wordClass}s`,
    examples: dictionary.filter((item) => item.wordClass === wordClass)
      .map((item) => ({ label: item.brand, href: `#/dictionary/${item.id}` })),
  }))
}

function sloganRows<T extends string>(labels: readonly T[], matches: (slogan: typeof slogans[number], label: T) => boolean): DistributionRow[] {
  return labels.map((label) => ({
    label,
    examples: slogans.filter((item) => matches(item, label))
      .map((item) => ({ label: item.text, context: item.brand, href: `#/slogans/${item.id}` })),
  }))
}

export const distributions = {
  words: lexicalRows(),
  forms: sloganRows(sloganForms, (slogan, form) => slogan.form === form),
  features: sloganRows(sloganFeatures, hasFeature),
}

export const attestationCount = dictionary.filter((item) => item.attestation).length
export const verbEntries = dictionary.filter((item) => item.wordClass === 'Verb')
export const serviceVerbs = verbEntries.filter((item) => item.scope === 'Product or service-specific')
export const broaderVerbs = verbEntries.filter((item) => item.scope === 'Broader activity')
export const sloganBrandCount = new Set(slogans.map((item) => item.brand)).size
