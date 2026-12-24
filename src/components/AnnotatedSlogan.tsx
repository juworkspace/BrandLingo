import { Fragment } from 'react'
import type { SloganEntry } from '../types'

export function AnnotatedSlogan({ item, selected, onSelect }: {
  item: SloganEntry
  selected?: number
  onSelect?: (index: number) => void
}) {
  const reference = item.text.toLowerCase()
  const ranges = item.annotations.flatMap((annotation, index) => {
    const phrase = annotation.text.toLowerCase()
    const matches = []
    let from = 0
    while (from < reference.length) {
      const start = reference.indexOf(phrase, from)
      if (start < 0) break
      const end = start + phrase.length
      matches.push({ start, end, index })
      from = end
    }
    return matches
  }).sort((first, second) => first.start - second.start)

  let endOfPrevious = 0
  return <>
    {ranges.map(({ start, end, index }) => {
      const before = item.text.slice(endOfPrevious, start)
      endOfPrevious = end
      const text = item.text.slice(start, end)
      const label = item.annotations[index].label
      return <Fragment key={start}>{before}{onSelect
        ? <button className={`annotation-word tone-${index}`} type="button" aria-label={`${text}: ${label}`} aria-pressed={selected === index} aria-controls="annotation-note" onClick={() => onSelect(index)}>{text}</button>
        : <mark className={`tone-${index}`}>{text}</mark>}
      </Fragment>
    })}
    {item.text.slice(endOfPrevious)}
  </>
}
