import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import ProgressRing from '../components/ProgressRing.jsx'
import TopicRow from '../components/TopicRow.jsx'
import { findTopic, subjects } from '../data/subjects.js'
import { addDays, dayOfMonth, relativeDay, todayKey, weekdayShort, weekRangeLabel } from '../lib/dates.js'
import { currentStreak, recommendedTopic, todayXp, topicKey, upcomingPlans, weekStats } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'

export default function Home() {
  const { state } = useProgress()
  const today = todayKey()
  const streak = currentStreak(state, today)
  const xpToday = todayXp(state, today)
  const [plan, ...laterPlans] = upcomingPlans(state, today)
  const week = weekStats(state, today)
  const restOfWeek = laterPlans.filter((p) => p.date <= addDays(week.start, 6))
  const planned = plan ? findTopic(plan.subjectId, plan.topicId) : null
  const next = planned ?? recommendedTopic(state)
  const greeting = state.name ? `Hei, ${state.name}` : 'Hei'
  const dateLabel = new Intl.DateTimeFormat('nb-NO', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())

  return (
    <div className="page page--home">
      <header className="home-head">
        <p className="home-head__date">
          {greeting} · <span>{dateLabel}</span>
        </p>
        <p className="brand">
          <span className="brand__mark" aria-hidden="true">
            <Icon name="bolt" size={18} />
          </span>
          Brain Snack
        </p>
        <p className="streak-chip" aria-label={`${streak} dager på rad`}>
          <Icon name="flame" size={18} />
          {streak}
        </p>
      </header>

      <section className="hero card card--dark" aria-labelledby="next-title">
        <p className="eyebrow eyebrow--light">{planned ? 'Neste økt' : 'Anbefalt nå'}</p>
        <h1 id="next-title" className="hero__title">
          {next.topic.title}
          <span className="hero__sub">{next.subject.name}</span>
        </h1>
        <p className="hero__meta">
          <Icon name="clock" size={16} />
          {planned ? `${relativeDay(plan.date, today)} kl. ${plan.time} • ` : ''}
          {next.topic.minutes} min
        </p>
        <Link
          className="btn btn--primary btn--block"
          to={`/okt/${next.subject.id}/${next.topic.id}${planned ? `?plan=${plan.id}` : ''}`}
        >
          Start økten
        </Link>
      </section>

      <section className="goal card" aria-labelledby="goal-title">
        <ProgressRing value={xpToday} max={state.dailyGoalXp} label={`${xpToday} av ${state.dailyGoalXp} XP i dag`}>
          <Icon name="target" size={22} />
        </ProgressRing>
        <div>
          <h2 id="goal-title" className="goal__title">
            Dagens mål
          </h2>
          <p className="muted">
            {xpToday >= state.dailyGoalXp
              ? `Nådd: ${xpToday} XP i dag`
              : `${xpToday} av ${state.dailyGoalXp} XP i dag. En snack gir ca. 50 XP.`}
          </p>
        </div>
      </section>

      <section className="card week-card" aria-labelledby="week-title">
        <p id="week-title" className="eyebrow">
          Denne uken · {weekRangeLabel(week.start)}
        </p>
        <dl className="week-stats">
          <div>
            <dt>minutter</dt>
            <dd>{week.minutes}</dd>
          </div>
          <div>
            <dt>{week.sessions === 1 ? 'økt fullført' : 'økter fullført'}</dt>
            <dd>{week.sessions}</dd>
          </div>
          <div>
            <dt>ukens mål</dt>
            <dd>
              {Math.min(week.sessions, week.goal)} av {week.goal}
            </dd>
          </div>
        </dl>
      </section>

      <section className="section" aria-labelledby="subjects-title">
        <div className="section__head">
          <h2 id="subjects-title" className="section__title">
            Hva vil du lære?
          </h2>
        </div>
        <ul className="subject-grid">
          {subjects.map((s) => (
            <li key={s.id}>
              <Link className={`subject-tile tone-${s.tone}`} to={`/fag/${s.id}`}>
                <span className="subject-tile__name">{s.name}</span>
                <span className="subject-tile__meta">{s.topics.length} emner</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="rest-title">
        <div className="section__head">
          <h2 id="rest-title" className="section__title">
            Resten av uken
          </h2>
          <Link className="text-link" to="/mine-okter">
            Se alle
          </Link>
        </div>
        {restOfWeek.length === 0 ? (
          <p className="muted">Ingen flere økter planlagt denne uken.</p>
        ) : (
          <ul className="plan-list">
            {restOfWeek.map((p) => {
              const found = findTopic(p.subjectId, p.topicId)
              if (!found) return null
              return (
                <li key={p.id}>
                  <Link className="plan-item plan-item--link" to={`/okt/${p.subjectId}/${p.topicId}?plan=${p.id}`}>
                    <span className="plan-item__when" aria-hidden="true">
                      <span>{weekdayShort(p.date).toUpperCase()}</span>
                      <span className="plan-item__time">{dayOfMonth(p.date)}</span>
                    </span>
                    <span className="plan-item__body">
                      <span className="plan-item__title">{found.topic.title}</span>
                      <span className="muted">
                        {relativeDay(p.date, today)} kl. {p.time} • {found.subject.name} • {p.minutes} min
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section className="section" aria-labelledby="quick-title">
        <div className="section__head">
          <h2 id="quick-title" className="section__title">
            Raske snacks
          </h2>
        </div>
        <ul className="topic-list">
          {subjects.slice(0, 3).map((s) => (
            <TopicRow
              key={s.id}
              subject={s}
              topic={s.topics[0]}
              mastery={state.mastery[topicKey(s.id, s.topics[0].id)]}
            />
          ))}
        </ul>
      </section>

      <Link className="btn btn--ghost btn--block" to="/planlegg">
        Planlegg en ny økt
      </Link>
    </div>
  )
}
