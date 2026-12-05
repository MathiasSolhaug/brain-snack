import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { todayKey } from '../lib/dates.js'
import { currentStreak } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'

const DAILY = [20, 30, 50, 80]
const WEEKLY = [2, 3, 4, 5, 7]

export default function Profile() {
  const { state, dispatch } = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const streak = currentStreak(state, todayKey())

  return (
    <div className="page">
      <PageHeader eyebrow="Profil" title={state.name || 'Din profil'} />

      <ul className="stat-row card">
        <li>
          <span className="stat__value">{state.xp}</span>
          <span className="stat__label">XP totalt</span>
        </li>
        <li>
          <span className="stat__value">{streak}</span>
          <span className="stat__label">dager på rad</span>
        </li>
        <li>
          <span className="stat__value">{state.history.length}</span>
          <span className="stat__label">økter</span>
        </li>
      </ul>

      <div className="field">
        <label className="field__label" htmlFor="name">
          Navn
        </label>
        <input
          id="name"
          className="input"
          value={state.name}
          maxLength={40}
          autoComplete="given-name"
          placeholder="Hva skal vi kalle deg?"
          onChange={(e) => dispatch({ type: 'setName', name: e.target.value })}
        />
      </div>

      <fieldset className="field">
        <legend className="field__label">Dagens mål (XP)</legend>
        <div className="chips">
          {DAILY.map((v) => (
            <label key={v} className={`chip${v === state.dailyGoalXp ? ' is-on' : ''}`}>
              <input
                type="radio"
                name="daily"
                className="sr-only"
                checked={v === state.dailyGoalXp}
                onChange={() => dispatch({ type: 'setDailyGoal', value: v })}
              />
              {v} XP
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend className="field__label">Ukens mål (økter)</legend>
        <div className="chips">
          {WEEKLY.map((v) => (
            <label key={v} className={`chip${v === state.weeklyGoal ? ' is-on' : ''}`}>
              <input
                type="radio"
                name="weekly"
                className="sr-only"
                checked={v === state.weeklyGoal}
                onChange={() => dispatch({ type: 'setWeeklyGoal', value: v })}
              />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      <section className="card stack">
        <h2 className="section__title">Personvern</h2>
        <p className="muted">
          Alt lagres bare på denne enheten (localStorage). Ingen konto, ingen sporing.
        </p>
        {confirmReset ? (
          <div className="sheet__actions">
            <button type="button" className="btn btn--ghost" onClick={() => setConfirmReset(false)}>
              Avbryt
            </button>
            <button
              type="button"
              className="btn btn--dark"
              onClick={() => {
                dispatch({ type: 'reset' })
                setConfirmReset(false)
              }}
            >
              Ja, slett alt
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn--ghost" onClick={() => setConfirmReset(true)}>
            Nullstill fremgang
          </button>
        )}
      </section>
    </div>
  )
}
