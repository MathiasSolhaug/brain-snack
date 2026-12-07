export const STORAGE_KEY = 'brain-snack:progress:v1'
// The app was called Sprint Snack before; read its saved progress once.
const LEGACY_KEY = 'sprint-snack:progress:v1'
export const STORAGE_VERSION = 1

export const initialProgress = {
  version: STORAGE_VERSION,
  name: '',
  xp: 0,
  streak: { count: 0, lastDate: null },
  dailyGoalXp: 30,
  weeklyGoal: 4,
  history: [],
  mastery: {},
  completed: {},
  planned: [],
  lastResult: null,
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

/** Lazy initial state for useReducer: never throws, falls back to a fresh start. */
export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_KEY)
    if (!raw) return initialProgress
    const data = JSON.parse(raw)
    if (!isObject(data) || data.version !== STORAGE_VERSION) return initialProgress
    return {
      ...initialProgress,
      name: typeof data.name === 'string' ? data.name : '',
      xp: Number.isFinite(data.xp) ? data.xp : 0,
      streak: isObject(data.streak) ? { ...initialProgress.streak, ...data.streak } : initialProgress.streak,
      dailyGoalXp: Number.isFinite(data.dailyGoalXp) ? data.dailyGoalXp : initialProgress.dailyGoalXp,
      weeklyGoal: Number.isFinite(data.weeklyGoal) ? data.weeklyGoal : initialProgress.weeklyGoal,
      history: Array.isArray(data.history) ? data.history : [],
      mastery: isObject(data.mastery) ? data.mastery : {},
      completed: isObject(data.completed) ? data.completed : {},
      planned: Array.isArray(data.planned) ? data.planned : [],
      lastResult: isObject(data.lastResult) ? data.lastResult : null,
    }
  } catch {
    return initialProgress
  }
}

export function saveProgress(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage can be full or blocked (private mode); the app keeps working in memory.
  }
}
