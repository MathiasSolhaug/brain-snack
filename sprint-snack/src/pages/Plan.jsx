import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { findSubject, subjects } from '../data/subjects.js'
import { addDays, dayOfMonth, monthYear, todayKey, weekdayShort } from '../lib/dates.js'
import { useProgress } from '../state/useProgress.js'

const TIMES = ['07:30', '15:00', '17:00', '19:00', '20:30']
const LENGTHS = [5, 10, 15]

export default function Plan() {
  const { dispatch } = useProgress()
  const navigate = useNavigate()
  const today = todayKey()
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i))

  const [subjectId, setSubjectId] = useState(subjects[0].id)
  const subject = findSubject(subjectId)
  const [topicId, setTopicId] = useState(subject.topics[0].id)
  const [date, setDate] = useState(days[1])
  const [time, setTime] = useState('17:00')
  const [minutes, setMinutes] = useState(15)
  const [remind, setRemind] = useState(true)

  function chooseSubject(id) {
    setSubjectId(id)
    setTopicId(findSubject(id).topics[0].id)
  }

  function save(e) {
    e.preventDefault()
    dispatch({
      type: 'plan',
      session: { id: `p${Date.now().toString(36)}`, subjectId, topicId, date, time, minutes, remind },
    })
    navigate('/mine-okter')
  }

  return (
    <div className="page">
      <PageHeader backTo="/" title="Planlegg en økt">
        <p className="muted">Små, faste økter slår lange økter av og til.</p>
      </PageHeader>

      <form className="plan" onSubmit={save}>
        <fieldset className="field">
          <legend className="field__label">Hva vil du lære?</legend>
          <div className="chips">
            {subjects.map((s) => (
              <label key={s.id} className={`chip${s.id === subjectId ? ' is-on' : ''}`}>
                <input
                  type="radio"
                  name="subject"
                  className="sr-only"
                  checked={s.id === subjectId}
                  onChange={() => chooseSubject(s.id)}
                />
                {s.name}
              </label>
            ))}
          </div>
          <label className="sr-only" htmlFor="topic">
            Emne
          </label>
          <select id="topic" className="select" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
            {subject.topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </fieldset>

        <fieldset className="field">
          <legend className="field__label">
            Når vil du lære? <span className="muted">{monthYear(date)}</span>
          </legend>
          <div className="day-row">
            {days.map((d) => (
              <label key={d} className={`day${d === date ? ' is-on' : ''}`}>
                <input type="radio" name="date" className="sr-only" checked={d === date} onChange={() => setDate(d)} />
                <span className="day__wd">{d === today ? 'I dag' : weekdayShort(d)}</span>
                <span className="day__num">{dayOfMonth(d)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend className="field__label">Klokkeslett</legend>
          <div className="chips">
            {TIMES.map((t) => (
              <label key={t} className={`chip${t === time ? ' is-on' : ''}`}>
                <input type="radio" name="time" className="sr-only" checked={t === time} onChange={() => setTime(t)} />
                {t}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend className="field__label">Hvor lenge?</legend>
          <div className="chips">
            {LENGTHS.map((m) => (
              <label key={m} className={`chip${m === minutes ? ' is-on' : ''}`}>
                <input
                  type="radio"
                  name="minutes"
                  className="sr-only"
                  checked={m === minutes}
                  onChange={() => setMinutes(m)}
                />
                {m} min
              </label>
            ))}
          </div>
        </fieldset>

        <label className="switch-row">
          <span className="switch-row__text">
            <span className="switch-row__title">Minn meg på økten</span>
            <span className="muted">{remind ? `Varsling kl. ${time}` : 'Ingen varsling'}</span>
          </span>
          <input
            type="checkbox"
            role="switch"
            className="switch"
            checked={remind}
            onChange={(e) => setRemind(e.target.checked)}
          />
        </label>

        <button type="submit" className="btn btn--primary btn--block">
          Lagre økten
        </button>
        <Link className="text-link" to="/mine-okter">
          Se planlagte økter
        </Link>
      </form>
    </div>
  )
}
