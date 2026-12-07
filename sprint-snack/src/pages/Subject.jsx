import { useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import FormulaList from '../components/FormulaList.jsx'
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
      {subject.topics.some((t) => t.formulas?.length) && (
        <section className={`section tone-${subject.tone}`} aria-labelledby="formulas-title">
          <h2 id="formulas-title" className="section__title">
            Formler forklart
          </h2>
          {subject.topics
            .filter((t) => t.formulas?.length)
            .map((t) => (
              <details key={t.id} className="formula-topic">
                <summary>
                  {t.title}
                  <span className="formula-topic__count">{t.formulas.length} formler</span>
                </summary>
                <FormulaList formulas={t.formulas} />
              </details>
            ))}
        </section>
      )}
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
