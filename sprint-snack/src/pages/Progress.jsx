import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ProgressRing from '../components/ProgressRing.jsx'
import { allTopics } from '../data/subjects.js'
import { todayKey, weekRangeLabel, weekdayShort } from '../lib/dates.js'
import { currentStreak, last7Days, perSubject, topicKey, weekStats } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'

export default function Progress() {
  const { state } = useProgress()
  const today = todayKey()
  const week = weekStats(state, today)
  const days = last7Days(state, today)
  const maxDay = Math.max(1, ...days.map((d) => d.count))
  const subjectsDone = perSubject(week.items)
  const practised = allTopics.filter(({ subject, topic }) => state.mastery[topicKey(subject.id, topic.id)] !== undefined)
  const streak = currentStreak(state, today)

  return (
    <div className="page">
      <PageHeader title="Fremgang">
        <p className="muted">Denne uken • {weekRangeLabel(week.start)}</p>
      </PageHeader>

      <section className="card week" aria-label="Ukens mål">
        <ProgressRing value={week.sessions} max={week.goal} size={96} stroke={10} label={`${week.sessions} av ${week.goal} økter`}>
          <span className="week__big">
            {week.sessions}/{week.goal}
          </span>
        </ProgressRing>
        <div>
          <p className="week__title">
            {week.sessions} av {week.goal} økter fullført
          </p>
          <p className="muted">
            {week.minutes} minutter denne uken • ukens mål
          </p>
          <p className="streak-line">
            <Icon name="flame" size={18} /> {streak} {streak === 1 ? 'dag' : 'dager'} på rad
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="days-title">
        <h2 id="days-title" className="section__title">
          Siste 7 dager
        </h2>
        <ol className="bars card">
          {days.map((d) => (
            <li key={d.date} className="bars__col">
              <span className="bars__track">
                <span className="bars__fill" style={{ height: `${(d.count / maxDay) * 100}%` }} />
              </span>
              <span className="bars__label">
                {weekdayShort(d.date)}
                <span className="sr-only">: {d.count} økter</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="subj-title">
        <h2 id="subj-title" className="section__title">
          Dette har du øvd på
        </h2>
        {subjectsDone.length === 0 ? (
          <p className="muted">
            Ingen økter denne uken ennå. <Link className="text-link" to="/">Ta en snack</Link>
          </p>
        ) : (
          <ul className="topic-list">
            {subjectsDone.map((row) => (
              <li key={row.subject.id} className={`stat-card tone-${row.subject.tone}`}>
                <span className="stat-card__name">
                  <span className="stat-card__dot" aria-hidden="true" />
                  {row.subject.name}
                </span>
                <span className="muted">
                  {row.sessions} {row.sessions === 1 ? 'økt' : 'økter'} • {row.minutes} minutter
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {practised.length > 0 && (
        <section className="section" aria-labelledby="mastery-title">
          <h2 id="mastery-title" className="section__title">
            Mestring
          </h2>
          <ul className="mastery card">
            {practised.map(({ subject, topic }) => {
              const pct = Math.round(state.mastery[topicKey(subject.id, topic.id)] * 100)
              return (
                <li key={topicKey(subject.id, topic.id)}>
                  <span className="mastery__row">
                    <span>{topic.title}</span>
                    <span className="muted">{pct} %</span>
                  </span>
                  <span className="meter" aria-hidden="true">
                    <span className="meter__fill" style={{ width: `${pct}%` }} />
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
