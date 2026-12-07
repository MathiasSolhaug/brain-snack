import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import FormulaList from '../components/FormulaList.jsx'
import Icon from '../components/Icon.jsx'
import TaskView from '../components/tasks/TaskView.jsx'
import { findTopic } from '../data/subjects.js'
import { todayKey } from '../lib/dates.js'
import { HAPTIC, haptic } from '../lib/haptics.js'
import { INSTRUCTION, answerText, grade, isAnswered, pickTasks, promptOf, scramble } from '../lib/grade.js'
import { topicKey } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'

const XP_PER_CORRECT = 10
const XP_BONUS = 5

function initialResponse(task) {
  if (!task) return null
  if (task.type === 'order') return scramble(task.items)
  if (task.type === 'fill') return ''
  return null
}

export default function Session() {
  const { subjectId, topicId } = useParams()
  // A new topic means a fresh run: remount instead of resetting state by hand.
  return <SessionRun key={`${subjectId}/${topicId}`} subjectId={subjectId} topicId={topicId} />
}

function SessionRun({ subjectId, topicId }) {
  const { state, dispatch } = useProgress()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const found = findTopic(subjectId, topicId)

  const [tasks] = useState(() =>
    found ? pickTasks(found.topic.tasks, state.completed[topicKey(subjectId, topicId)] ?? 0) : [],
  )
  const [index, setIndex] = useState(0)
  const [response, setResponse] = useState(() => initialResponse(tasks[0]))
  const [checked, setChecked] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const [results, setResults] = useState([])
  const [confirmExit, setConfirmExit] = useState(false)
  const startRef = useRef(0)
  const feedbackRef = useRef(null)

  useEffect(() => {
    startRef.current = Date.now()
  }, [])

  useEffect(() => {
    if (checked) feedbackRef.current?.focus()
  }, [checked])


  if (!found) {
    return (
      <section className="page">
        <h1 className="page-title">Fant ikke økten</h1>
        <p className="muted">Denne snacken finnes ikke lenger.</p>
        <Link className="btn btn--primary" to="/">
          Til forsiden
        </Link>
      </section>
    )
  }

  const { subject, topic } = found
  const task = tasks[index]
  const isLast = index === tasks.length - 1
  const ok = checked ? grade(task, response) : null

  function check(value = response) {
    if (checked || !isAnswered(task, value)) return
    const right = grade(task, value)
    setResponse(value)
    setChecked(true)
    haptic(right ? HAPTIC.correct : HAPTIC.wrong)
    setResults((r) => [...r, { prompt: promptOf(task), ok: right, answer: answerText(task) }])
  }

  function finish() {
    const correct = results.filter((r) => r.ok).length
    const seconds = Math.max(1, Math.round((Date.now() - startRef.current) / 1000))
    dispatch({
      type: 'complete',
      today: todayKey(),
      subjectId,
      topicId,
      correct,
      total: tasks.length,
      seconds,
      xp: correct * XP_PER_CORRECT + XP_BONUS,
      planId: params.get('plan'),
      items: results,
    })
    navigate('/resultat', { replace: true })
  }

  function next() {
    if (isLast) {
      finish()
      return
    }
    setIndex(index + 1)
    setResponse(initialResponse(tasks[index + 1]))
    setChecked(false)
    setFlipped(false)
  }

  return (
    <section className={`session tone-${subject.tone}`} aria-labelledby="task-prompt">
      <header className="session__top">
        <button type="button" className="icon-btn" onClick={() => setConfirmExit(true)} aria-label="Avslutt økten">
          <Icon name="x" />
        </button>
        <div
          className="session__bar"
          role="progressbar"
          aria-label="Fremdrift i økten"
          aria-valuemin={0}
          aria-valuemax={tasks.length}
          aria-valuenow={index + (checked ? 1 : 0)}
        >
          <span style={{ width: `${((index + (checked ? 1 : 0)) / tasks.length) * 100}%` }} />
        </div>
        <span className="session__count">
          {index + 1}/{tasks.length}
        </span>
      </header>

      {confirmExit && (
        <div className="sheet sheet--warn" role="alertdialog" aria-labelledby="exit-title" aria-describedby="exit-text">
          <h2 id="exit-title" className="sheet__title">
            Avslutte økten?
          </h2>
          <p id="exit-text">Svarene i denne økten blir ikke lagret.</p>
          <div className="sheet__actions">
            <button type="button" className="btn btn--ghost" onClick={() => setConfirmExit(false)} autoFocus>
              Fortsett økten
            </button>
            <button type="button" className="btn btn--dark" onClick={() => navigate('/')}>
              Avslutt
            </button>
          </div>
        </div>
      )}

      <div className="session__body">
        <p className="eyebrow">
          {subject.name} • {topic.title}
        </p>
        <h1 id="task-prompt" className="session__prompt">
          {promptOf(task)}
        </h1>
        <p className="session__hint">{INSTRUCTION[task.type]}</p>
        <TaskView
          task={task}
          response={response}
          checked={checked}
          onChange={setResponse}
          onSubmit={() => check()}
          flipped={flipped}
          onFlip={() => setFlipped(true)}
        />
        {topic.formulas?.length > 0 && (
          <details className="formula-peek">
            <summary>Formelark for {topic.title.toLowerCase()}</summary>
            <FormulaList formulas={topic.formulas} />
          </details>
        )}
      </div>

      <footer className="session__foot">
        {checked ? (
          <div
            ref={feedbackRef}
            tabIndex={-1}
            className={`feedback ${ok ? 'feedback--ok' : 'feedback--miss'}`}
            onKeyDown={(e) => {
              // Focus lands here after checking; Enter continues (the button handles its own Enter).
              if (e.key === 'Enter' && e.target === e.currentTarget && !e.repeat) {
                e.preventDefault()
                next()
              }
            }}
            role="status"
          >
            <div className="feedback__body">
            <p className="feedback__title">
              <Icon name={ok ? 'check' : 'x'} size={22} />
              {task.type === 'flash' ? (ok ? 'Bra, du kunne den!' : 'Den tar vi igjen senere') : ok ? 'Riktig!' : 'Ikke helt'}
              {ok && <span className="xp-pop">+{XP_PER_CORRECT} XP</span>}
            </p>
            {!ok && task.type !== 'flash' && <p className="feedback__answer">Riktig svar: {answerText(task)}</p>}
            {task.explain && <p className="feedback__explain">{task.explain}</p>}
            </div>
            <div className="feedback__action">
              <button type="button" className="btn btn--primary btn--block" onClick={next}>
                {isLast ? 'Se resultat' : 'Fortsett'}
              </button>
              <p className="feedback__kbd" aria-hidden="true">
                eller trykk <kbd>Enter</kbd>
              </p>
            </div>
          </div>
        ) : task.type === 'flash' ? (
          flipped ? (
            <div className="session__rate">
              <button type="button" className="btn btn--ghost" onClick={() => check('again')}>
                Øv mer
              </button>
              <button type="button" className="btn btn--primary" onClick={() => check('knew')}>
                Jeg kunne det
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn--primary btn--block" onClick={() => setFlipped(true)}>
              Snu kortet
            </button>
          )
        ) : (
          <>
          {!isAnswered(task, response) && (
            <p id="check-hint" className="session__check-hint">
              {task.type === 'fill' ? 'Skriv svaret ditt først' : task.type === 'order' ? 'Dra kortene i rekkefølge, så sjekk' : 'Velg et svar først'}
            </p>
          )}
          <button
            type="button"
            className="btn btn--primary btn--block"
            onClick={() => check()}
            disabled={!isAnswered(task, response)}
            aria-describedby={isAnswered(task, response) ? undefined : 'check-hint'}
          >
            Sjekk svar
          </button>
          </>
        )}
      </footer>
    </section>
  )
}
