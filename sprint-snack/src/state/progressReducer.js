import { addDays } from '../lib/dates.js'
import { initialProgress } from './storage.js'

const byWhen = (a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)

export function progressReducer(state, action) {
  switch (action.type) {
    case 'complete': {
      const { today, subjectId, topicId, correct, total, seconds, xp, planId, items } = action
      const key = `${subjectId}/${topicId}`
      const last = state.streak.lastDate
      let count = 1
      if (last === today) count = state.streak.count
      else if (last === addDays(today, -1)) count = state.streak.count + 1
      const ratio = total > 0 ? correct / total : 0
      return {
        ...state,
        xp: state.xp + xp,
        streak: { count, lastDate: today },
        history: [...state.history, { date: today, subjectId, topicId, correct, total, seconds, xp }].slice(-500),
        mastery: { ...state.mastery, [key]: Math.max(state.mastery[key] ?? 0, ratio) },
        completed: { ...state.completed, [key]: (state.completed[key] ?? 0) + 1 },
        planned: planId ? state.planned.filter((p) => p.id !== planId) : state.planned,
        lastResult: { subjectId, topicId, correct, total, seconds, xp, streak: count, items, date: today },
      }
    }
    case 'plan':
      return { ...state, planned: [...state.planned, action.session].sort(byWhen) }
    case 'unplan':
      return { ...state, planned: state.planned.filter((p) => p.id !== action.id) }
    case 'setName':
      return { ...state, name: action.name.slice(0, 40) }
    case 'setDailyGoal':
      return { ...state, dailyGoalXp: action.value }
    case 'setWeeklyGoal':
      return { ...state, weeklyGoal: action.value }
    case 'reset':
      return initialProgress
    default:
      return state
  }
}
