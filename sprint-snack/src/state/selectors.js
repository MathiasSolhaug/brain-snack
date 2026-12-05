import { subjects } from '../data/subjects.js'
import { addDays, minutesFromSeconds, weekStart } from '../lib/dates.js'

export const topicKey = (subjectId, topicId) => `${subjectId}/${topicId}`

export function currentStreak(state, today) {
  const { count, lastDate } = state.streak
  return lastDate === today || lastDate === addDays(today, -1) ? count : 0
}

export function todayXp(state, today) {
  return state.history.filter((h) => h.date === today).reduce((sum, h) => sum + h.xp, 0)
}

export function weekStats(state, today) {
  const start = weekStart(today)
  const end = addDays(start, 6)
  const items = state.history.filter((h) => h.date >= start && h.date <= end)
  const seconds = items.reduce((sum, h) => sum + h.seconds, 0)
  return { start, items, sessions: items.length, minutes: minutesFromSeconds(seconds), goal: state.weeklyGoal }
}

export function last7Days(state, today) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i - 6)
    return { date, count: state.history.filter((h) => h.date === date).length }
  })
}

export function perSubject(items) {
  return subjects
    .map((s) => {
      const mine = items.filter((h) => h.subjectId === s.id)
      const seconds = mine.reduce((sum, h) => sum + h.seconds, 0)
      return { subject: s, sessions: mine.length, minutes: minutesFromSeconds(seconds) }
    })
    .filter((row) => row.sessions > 0)
}

export function upcomingPlans(state, today) {
  return state.planned.filter((p) => p.date >= today)
}

/** The least-mastered topic, so "continue" always points somewhere useful. */
export function recommendedTopic(state) {
  let best = null
  for (const subject of subjects) {
    for (const topic of subject.topics) {
      const m = state.mastery[topicKey(subject.id, topic.id)] ?? -1
      if (best === null || m < best.mastery) best = { subject, topic, mastery: m }
    }
  }
  return best
}

/** The topic after this one (same subject first, then the next subject). */
export function nextTopic(subjectId, topicId) {
  const flat = subjects.flatMap((s) => s.topics.map((t) => ({ subject: s, topic: t })))
  const i = flat.findIndex((x) => x.subject.id === subjectId && x.topic.id === topicId)
  return flat[(i + 1) % flat.length]
}
