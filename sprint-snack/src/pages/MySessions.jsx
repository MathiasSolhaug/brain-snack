import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { findTopic } from '../data/subjects.js'
import { relativeDay, todayKey } from '../lib/dates.js'
import { upcomingPlans } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'

export default function MySessions() {
  const { state, dispatch } = useProgress()
  const today = todayKey()
  const plans = upcomingPlans(state, today)
    .map((p) => ({ plan: p, found: findTopic(p.subjectId, p.topicId) }))
    .filter((x) => x.found)

  return (
    <div className="page">
      <PageHeader backTo="/planlegg" backLabel="Planlegg" title="Mine økter" />
      {plans.length === 0 ? (
        <div className="card empty">
          <p>Du har ingen planlagte økter.</p>
          <Link className="btn btn--primary" to="/planlegg">
            Planlegg en økt
          </Link>
        </div>
      ) : (
        <ul className="plan-list">
          {plans.map(({ plan, found }) => (
            <li key={plan.id} className={`plan-item card tone-${found.subject.tone}`}>
              <div className="plan-item__when">
                <span className="eyebrow">{relativeDay(plan.date, today)}</span>
                <span className="plan-item__time">{plan.time}</span>
              </div>
              <div className="plan-item__body">
                <p className="plan-item__title">{found.topic.title}</p>
                <p className="muted">
                  {found.subject.name} • {plan.minutes} min
                </p>
              </div>
              <div className="plan-item__actions">
                <Link
                  className="icon-btn icon-btn--accent"
                  to={`/okt/${plan.subjectId}/${plan.topicId}?plan=${plan.id}`}
                  aria-label={`Start ${found.topic.title} nå`}
                >
                  <Icon name="forward" size={20} />
                </Link>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => dispatch({ type: 'unplan', id: plan.id })}
                  aria-label={`Slett økten ${found.topic.title}`}
                >
                  <Icon name="trash" size={20} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
