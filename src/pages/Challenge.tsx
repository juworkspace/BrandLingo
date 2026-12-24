import { useEffect, useRef, type FormEvent } from 'react'
import { BookOpen, Check, CircleHelp, RotateCcw, X } from 'lucide-react'
import { PageIntro } from '../components/ui'
import { questions } from '../data/questions'
import { useChallengeProgress } from '../hooks/useChallengeProgress'

const letters = 'ABCDE'

export default function Challenge() {
  const { progress, storageAvailable, start, select, check, next } = useChallengeProgress()
  const heading = useRef<HTMLHeadingElement>(null)
  const focusNext = useRef(false)
  const { started, answers, draft, index } = progress
  const current = questions[index]
  const answered = answers[index]
  const complete = started && index === questions.length
  const score = answers.filter((answer, i) => answer === questions[i].answer).length

  useEffect(() => {
    if (focusNext.current) {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'nearest' })
      focusNext.current = false
    }
  }, [started, index])

  function onNext(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (answered) {
      focusNext.current = true
      next()
    } else {
      check()
    }
  }

  function begin() {
    focusNext.current = true
    start()
  }

  return <>
    <PageIntro title="Language Challenge" description="Apply the paper’s approach to word class, semantic change and the grammar of slogans." aside={<span className="intro-stat"><strong>{questions.length}</strong> questions</span>} />
    <div className="container challenge-layout">
      {!started ? <div className="challenge-welcome">
        <div className="challenge-stamp"><CircleHelp size={56} strokeWidth={1.2} /></div>
        <div><h2>Try the analysis yourself</h2>
          <p>Choose an answer for each question. You’ll get an explanation and a link to the relevant entry. {storageAvailable ? 'Your progress is saved in this browser.' : 'Your progress is available during this visit.'}</p>
          <button className="button button-dark" type="button" onClick={begin}>Start challenge</button></div>
      </div> : complete ? <div className="challenge-result">
        <div className="result-score" aria-label={`${score} correct out of ${questions.length}`}><strong>{score}</strong><span> / {questions.length}</span></div>
        <div className="result-content">
          <h2 ref={heading} tabIndex={-1}>Challenge complete</h2>
          <p>You answered {score} of {questions.length} questions correctly.</p>
          <button className="button button-dark" type="button" onClick={begin}><RotateCcw size={18} /> Try again</button>
        </div>
        {score < questions.length && <details className="review-missed">
          <summary>Review missed questions</summary>
          <ol>{questions.map((question, i) => answers[i] === question.answer ? null : <li key={question.id} value={i + 1}>
            <strong>{question.prompt}</strong>
            <p>{question.explanation}</p>
            <a className="text-link" href={question.review.href}>Review {question.review.label}</a>
          </li>)}</ol>
        </details>}
      </div> : <div className="challenge-active">
        <aside className="challenge-progress">
          <label htmlFor="challenge-progress">Your progress <span>{answers.length} / {questions.length}</span></label>
          <progress id="challenge-progress" max={questions.length} value={answers.length} />
          <p>{storageAvailable ? 'Saved in this browser.' : 'Available during this visit.'}</p>
          <span className="running-score">{score} correct</span>
        </aside>
        <form className="question-card" onSubmit={onNext}>
          <div className="question-meta"><span>Question {index + 1} of {questions.length}</span><span className="pill">{current.type}</span></div>
          <h2 id="current-question" ref={heading} tabIndex={-1}>{current.prompt}</h2>
          <fieldset disabled={Boolean(answered)} aria-labelledby="current-question">
            {current.options.map((option, optionIndex) => {
              const status = answered ? option === current.answer ? 'correct' : option === answered ? 'incorrect' : '' : ''
              return <label className="answer" key={option} data-status={status}>
                <input type="radio" name={current.id} value={option} checked={(answered ?? draft) === option} onChange={() => select(option)} />
                <span className="answer-letter" aria-hidden="true">{letters[optionIndex]}</span><span>{option}</span>
                {status && <span className="answer-status">{status === 'correct' ? <><Check size={19} /><span className="sr-only">Correct answer</span></> : <><X size={19} /><span className="sr-only">Incorrect answer</span></>}</span>}
              </label>
            })}
          </fieldset>
          {answered && <div className={`feedback ${answered === current.answer ? 'feedback-correct' : 'feedback-incorrect'}`} role="status">
            <h3>{answered === current.answer ? 'Correct' : 'Incorrect'}</h3>
            <p>{current.explanation}</p>
            <a className="text-link" href={current.review.href}><BookOpen size={16} /> Review {current.review.label}</a>
          </div>}
          <button className="button button-dark" type="submit" disabled={!answered && !draft}>
            {answered ? index + 1 === questions.length ? 'See result' : 'Next question' : 'Check answer'}
          </button>
        </form>
      </div>}
    </div>
  </>
}
