import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import ProgressRing from '../components/ProgressRing.jsx'
import { findTopic } from '../data/subjects.js'
import { formatDuration } from '../lib/dates.js'
import { nextTopic } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'

export default function Result() {
  const { state } = useProgress()
  const r = state.lastResult
  const found = r ? findTopic(r.subjectId, r.topicId) : null

  if (!r || !found || !Array.isArray(r.items) || !(r.total > 0)) {
    return (
      <div className="page">
        <h1 className="page-title">Ingen resultat ennå</h1>
        <p className="muted">Fullfør en snack, så ser du oppsummeringen her.</p>
        <Link className="btn btn--primary" to="/">
          Finn en snack
        </Link>
      </div>
    )
  }

  const after = nextTopic(r.subjectId, r.topicId)
  const pct = Math.round((r.correct / r.total) * 100)
  const headline = pct === 100 ? 'Alt riktig' : pct >= 60 ? 'Bra jobbet' : 'Godt forsøk'

  return (
    <div className="page">
      <header className="result-head">
        <p className="eyebrow">Økt fullført</p>
        <h1 className="page-title">{headline}</h1>
        <p className="muted">
          {found.subject.name} • {found.topic.title}
        </p>
      </header>

      <section className="card result-score" aria-label="Resultat">
        <ProgressRing value={r.correct} max={r.total} size={112} stroke={12} label={`${r.correct} av ${r.total} riktige`}>
          <span className="result-score__big">
            {r.correct}/{r.total}
          </span>
        </ProgressRing>
        <ul className="stat-row">
          <li>
            <span className="stat__value">+{r.xp}</span>
            <span className="stat__label">XP</span>
          </li>
          <li>
            <span className="stat__value">{formatDuration(r.seconds)}</span>
            <span className="stat__label">tid</span>
          </li>
          <li>
            <span className="stat__value">
              <Icon name="flame" size={18} /> {r.streak}
            </span>
            <span className="stat__label">{r.streak === 1 ? 'dag på rad' : 'dager på rad'}</span>
          </li>
        </ul>
      </section>

      <section className="section" aria-labelledby="summary-title">
        <h2 id="summary-title" className="section__title">
          Oppsummering
        </h2>
        <ol className="summary">
          {r.items.map((item, i) => (
            <li key={i} className={`summary__item ${item.ok ? 'summary__item--ok' : 'summary__item--miss'}`}>
              <Icon name={item.ok ? 'check' : 'x'} size={20} />
              <span className="summary__text">
                <span className="summary__prompt">{item.prompt}</span>
                {!item.ok && <span className="summary__answer">Riktig svar: {item.answer}</span>}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="stack result-actions">
        <Link className="btn btn--primary btn--block" to={`/okt/${after.subject.id}/${after.topic.id}`}>
          Neste snack: {after.topic.title}
        </Link>
        <Link className="btn btn--ghost btn--block" to={`/okt/${r.subjectId}/${r.topicId}`}>
          Prøv igjen
        </Link>
        <Link className="btn btn--ghost btn--block" to="/">
          Til forsiden
        </Link>
      </div>
    </div>
  )
}
