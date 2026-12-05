// Local calendar dates as 'YYYY-MM-DD' keys (no time zones in storage).
const MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember']
const WEEKDAYS = ['søn', 'man', 'tir', 'ons', 'tor', 'fre', 'lør']

const pad = (n) => String(n).padStart(2, '0')

export function toKey(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function todayKey() {
  return toKey(new Date())
}

export function addDays(key, n) {
  const d = fromKey(key)
  d.setDate(d.getDate() + n)
  return toKey(d)
}

/** Monday of the week that contains `key`. */
export function weekStart(key) {
  const d = fromKey(key)
  const dow = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - dow)
  return toKey(d)
}

/** "1.–7. desember" or "29. desember – 4. januar" */
export function weekRangeLabel(startKey) {
  const s = fromKey(startKey)
  const e = fromKey(addDays(startKey, 6))
  if (s.getMonth() === e.getMonth()) return `${s.getDate()}.–${e.getDate()}. ${MONTHS[e.getMonth()]}`
  return `${s.getDate()}. ${MONTHS[s.getMonth()]} – ${e.getDate()}. ${MONTHS[e.getMonth()]}`
}

export function weekdayShort(key) {
  return WEEKDAYS[fromKey(key).getDay()]
}

export function dayOfMonth(key) {
  return fromKey(key).getDate()
}

export function monthYear(key) {
  const d = fromKey(key)
  const m = MONTHS[d.getMonth()]
  return `${m[0].toUpperCase()}${m.slice(1)} ${d.getFullYear()}`
}

/** "I dag", "I morgen" or "tor 26. november" */
export function relativeDay(key, today) {
  if (key === today) return 'I dag'
  if (key === addDays(today, 1)) return 'I morgen'
  const d = fromKey(key)
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()}. ${MONTHS[d.getMonth()]}`
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.round(seconds))
  const m = Math.floor(s / 60)
  const rest = s % 60
  if (m === 0) return `${rest} s`
  return rest === 0 ? `${m} min` : `${m} min ${rest} s`
}

export function minutesFromSeconds(seconds) {
  return seconds > 0 ? Math.max(1, Math.round(seconds / 60)) : 0
}
