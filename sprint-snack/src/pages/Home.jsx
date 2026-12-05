import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import ProgressRing from '../components/ProgressRing.jsx'
import TopicRow from '../components/TopicRow.jsx'
import { findTopic, subjects } from '../data/subjects.js'
import { relativeDay, todayKey } from '../lib/dates.js'
import { currentStreak, recommendedTopic, todayXp, topicKey, upcomingPlans } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'

export default function Home() {
  const { state } = useProgress()
  const today = todayKey()
  const streak = currentStreak(state, today)
  const xpToday = todayXp(state, today)
  const plan = upcomingPlans(state, today)[0]
  const planned = plan ? findTopic(plan.subjectId, plan.topicId) : null
  const next = planned ?? recommendedTopic(state)
  const greeting = state.name ? `Hei, ${state.name}!` : 'Hei!'

  return (
    <div className="page">
      <header className="home-head">
        <p className="brand">
          <span className="brand__mark" aria-hidden="true">
            <Icon name="bolt" size={18} />
          </span>
          Sprint Snack
        </p>
        <p className="streak-chip" aria-label={`${streak} dager på rad`}>
          <Icon name="flame" size={18} />
          {streak}
        </p>
      </header>

      <section className="hero card card--dark" aria-labelledby="next-title">
        <p className="eyebrow eyebrow--light">{planned ? 'Neste økt' : 'Anbefalt nå'}</p>
        <h1 id="next-title" className="hero__title">
          {greeting}
          <span className="hero__sub">
            {next.subject.name} • {next.topic.title}
          </span>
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
              ? `Nådd! ${xpToday} XP i dag.`
              : `${xpToday} av ${state.dailyGoalXp} XP. En snack til gir ca. 50 XP.`}
          </p>
        </div>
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

      <section className="section" aria-labelledby="quick-title">
        <div className="section__head">
          <h2 id="quick-title" className="section__title">
            Raske snacks
          </h2>
          <Link className="text-link" to="/planlegg">
            Planlegg en ny økt
          </Link>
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
    </div>
  )
}
