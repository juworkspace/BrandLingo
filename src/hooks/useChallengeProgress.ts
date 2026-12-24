import { useEffect, useState } from 'react'
import { questions } from '../data/questions'

const key = 'brandlingo.challenge.v1'

interface Progress {
  started: boolean
  index: number
  answers: string[]
  draft: string | null
}

const initial: Progress = { started: false, index: 0, answers: [], draft: null }

function readProgress(): Progress {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return initial
    const saved = JSON.parse(raw)
    if (!saved?.started || !Array.isArray(saved.answers)) return initial
    const answers: string[] = []
    for (const question of questions) {
      const answer = saved.answers[answers.length]
      if (!question.options.includes(answer)) break
      answers.push(answer)
    }
    const earliest = Math.max(0, answers.length - 1)
    const index = Math.min(answers.length, Math.max(earliest, Number.isInteger(saved.index) ? saved.index : answers.length))
    const draft = index >= answers.length && questions[index]?.options.includes(saved.draft) ? saved.draft : null
    return { started: true, index, answers, draft }
  } catch {
    return initial
  }
}

export function useChallengeProgress() {
  const [progress, setProgress] = useState(readProgress)
  const [storageAvailable, setStorageAvailable] = useState(true)

  useEffect(() => {
    try {
      if (progress.started) localStorage.setItem(key, JSON.stringify(progress))
      else localStorage.removeItem(key)
    } catch {
      setStorageAvailable(false)
    }
  }, [progress])

  return {
    progress, storageAvailable,
    start: () => setProgress({ ...initial, started: true }),
    select: (draft: string) => setProgress((current) => ({ ...current, draft })),
    check: () => setProgress((current) => {
      if (current.index !== current.answers.length || !current.draft) return current
      return { ...current, answers: [...current.answers, current.draft], draft: null }
    }),
    next: () => setProgress((current) => current.index < current.answers.length
      ? { ...current, index: current.index + 1 } : current),
  }
}
