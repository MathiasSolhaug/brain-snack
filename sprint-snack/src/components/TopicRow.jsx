import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function TopicRow({ subject, topic, mastery, showSubject = true }) {
  const pct = mastery === undefined ? null : Math.round(mastery * 100)
  return (
    <li>
      <Link className={`topic-row tone-${subject.tone}`} to={`/okt/${subject.id}/${topic.id}`}>
        <span className="topic-row__badge" aria-hidden="true">
          {subject.name.slice(0, 1)}
        </span>
        <span className="topic-row__body">
          <span className="topic-row__title">{topic.title}</span>
          <span className="topic-row__meta">
            {showSubject && `${subject.name} • `}
            {topic.minutes} min
            {pct !== null && ` • ${pct} % riktig`}
          </span>
          {pct !== null && (
            <span className="meter" aria-hidden="true">
              <span className="meter__fill" style={{ width: `${pct}%` }} />
            </span>
          )}
        </span>
        <Icon name="forward" size={20} className="topic-row__chevron" />
      </Link>
    </li>
  )
}
