import { useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import TopicRow from '../components/TopicRow.jsx'
import { findSubject } from '../data/subjects.js'
import { topicKey } from '../state/selectors.js'
import { useProgress } from '../state/useProgress.js'
import NotFound from './NotFound.jsx'

export default function Subject() {
  const { subjectId } = useParams()
  const { state } = useProgress()
  const subject = findSubject(subjectId)
  if (!subject) return <NotFound />

  return (
    <div className="page">
      <PageHeader backTo="/" eyebrow="Fag" title={subject.name}>
        <p className="muted">{subject.blurb}</p>
      </PageHeader>
      <section className="section" aria-labelledby="topics-title">
        <h2 id="topics-title" className="section__title">
          Emner
        </h2>
        <ul className="topic-list">
          {subject.topics.map((t) => (
            <TopicRow
              key={t.id}
              subject={subject}
              topic={t}
              showSubject={false}
              mastery={state.mastery[topicKey(subject.id, t.id)]}
            />
          ))}
        </ul>
      </section>
      <section className="section">
        <h2 className="section__title">Kompetansemål (LK20, forenklet)</h2>
        <ul className="goal-list">
          {subject.topics.map((t) => (
            <li key={t.id}>
              <strong>{t.title}:</strong> {t.goal}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
