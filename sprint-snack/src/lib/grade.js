// Grading for the data-driven task types: mc, tf, fill, flash, order.

function hash(text) {
  let h = 0
  for (const ch of text) h = (h * 31 + ch.codePointAt(0)) >>> 0
  return h
}

/** Deterministic shuffle for ordering tasks (never returns the solved order). */
export function scramble(items) {
  const out = [...items].sort((a, b) => hash(a) - hash(b))
  return out.every((x, i) => x === items[i]) ? [...items].reverse() : out
}

/** Picks `count` tasks, rotating through the topic each time it is played. */
export function pickTasks(tasks, timesPlayed, count = 5) {
  const n = Math.min(count, tasks.length)
  const start = (timesPlayed * n) % tasks.length
  return Array.from({ length: n }, (_, i) => tasks[(start + i) % tasks.length])
}

export function normalize(value) {
  return String(value ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[«»"“”.!?]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\s*(kr|%|prosent)$/, '')
    .trim()
}

function asNumber(text) {
  const t = text.replace(/\s/g, '').replace(',', '.')
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null
}

function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i += 1) {
    let prev = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j += 1) {
      const tmp = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return row[b.length]
}

/** Tolerant match: case, spacing, punctuation, units, decimal comma, one typo in longer words. */
export function matchesFill(input, answers) {
  const given = normalize(input)
  if (!given) return false
  const givenNum = asNumber(given)
  return answers.some((answer) => {
    const want = normalize(answer)
    const wantNum = asNumber(want)
    if (givenNum !== null && wantNum !== null) return Math.abs(givenNum - wantNum) < 1e-9
    if (given === want) return true
    return wantNum === null && want.length >= 5 && distance(given, want) <= 1
  })
}

export function isAnswered(task, response) {
  if (task.type === 'order') return true
  if (task.type === 'fill') return normalize(response) !== ''
  return response !== null && response !== undefined
}

export function grade(task, response) {
  switch (task.type) {
    case 'mc':
      return response === task.answer
    case 'tf':
      return response === task.answer
    case 'fill':
      return matchesFill(response, task.answers)
    case 'flash':
      return response === 'knew'
    case 'order':
      return Array.isArray(response) && response.every((item, i) => item === task.items[i])
    default:
      return false
  }
}

export function answerText(task) {
  switch (task.type) {
    case 'mc':
      return task.options[task.answer]
    case 'tf':
      return task.answer ? 'Sant' : 'Usant'
    case 'fill':
      return `${task.answers[0]}${task.suffix ? ` ${task.suffix}` : ''}`
    case 'order':
      return task.items.join(' → ')
    case 'flash':
      return task.back
    default:
      return ''
  }
}

export function promptOf(task) {
  return task.type === 'flash' ? task.front : task.prompt
}

export const INSTRUCTION = {
  mc: 'Velg ett svar',
  tf: 'Sant eller usant?',
  fill: 'Skriv svaret',
  order: 'Dra kortene i riktig rekkefølge',
  flash: 'Tenk på svaret, og snu kortet',
}
