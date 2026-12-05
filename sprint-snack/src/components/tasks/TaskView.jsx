import Icon from '../Icon.jsx'

function ChoiceTask({ task, response, checked, onChange }) {
  return (
    <div className="choices" role="group" aria-label="Svaralternativer">
      {task.options.map((option, i) => {
        let state = ''
        if (checked && i === task.answer) state = ' is-correct'
        else if (checked && i === response) state = ' is-wrong'
        else if (i === response) state = ' is-selected'
        return (
          <button
            key={option}
            type="button"
            className={`choice${state}`}
            aria-pressed={i === response}
            disabled={checked}
            onClick={() => onChange(i)}
          >
            <span className="choice__key" aria-hidden="true">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="choice__text">{option}</span>
            {checked && i === task.answer && <Icon name="check" size={20} />}
            {checked && i === response && i !== task.answer && <Icon name="x" size={20} />}
          </button>
        )
      })}
    </div>
  )
}

function TrueFalseTask({ task, response, checked, onChange }) {
  const options = [
    { value: true, label: 'Sant', icon: 'check' },
    { value: false, label: 'Usant', icon: 'x' },
  ]
  return (
    <div className="tf" role="group" aria-label="Sant eller usant">
      {options.map((o) => {
        let state = ''
        if (checked && o.value === task.answer) state = ' is-correct'
        else if (checked && o.value === response) state = ' is-wrong'
        else if (o.value === response) state = ' is-selected'
        return (
          <button
            key={o.label}
            type="button"
            className={`tf__btn${state}`}
            aria-pressed={o.value === response}
            disabled={checked}
            onClick={() => onChange(o.value)}
          >
            <Icon name={o.icon} size={28} />
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

function FillTask({ task, response, checked, onChange, onSubmit }) {
  return (
    <form
      className="fill"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <label className="sr-only" htmlFor="fill-answer">
        Ditt svar
      </label>
      <div className="fill__row">
        <input
          id="fill-answer"
          className="fill__input"
          value={response}
          onChange={(e) => onChange(e.target.value)}
          disabled={checked}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          enterKeyHint="done"
          placeholder="Skriv her"
          autoFocus
        />
        {task.suffix && <span className="fill__suffix">{task.suffix}</span>}
      </div>
    </form>
  )
}

function OrderTask({ response, checked, onChange, task }) {
  const move = (from, to) => {
    if (to < 0 || to >= response.length) return
    const next = [...response]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    onChange(next)
  }
  return (
    <ol className="order">
      {response.map((item, i) => {
        const state = checked ? (item === task.items[i] ? ' is-correct' : ' is-wrong') : ''
        return (
          <li key={item} className={`order__item${state}`}>
            <span className="order__pos" aria-hidden="true">
              {i + 1}
            </span>
            <span className="order__text">{item}</span>
            {!checked && (
              <span className="order__moves">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => move(i, i - 1)}
                  disabled={i === 0}
                  aria-label={`Flytt «${item}» opp`}
                >
                  <Icon name="up" size={20} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => move(i, i + 1)}
                  disabled={i === response.length - 1}
                  aria-label={`Flytt «${item}» ned`}
                >
                  <Icon name="down" size={20} />
                </button>
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function FlashTask({ task, flipped, onFlip }) {
  return (
    <button
      type="button"
      className={`flash${flipped ? ' is-flipped' : ''}`}
      onClick={onFlip}
      disabled={flipped}
      aria-live="polite"
    >
      <span className="eyebrow">{flipped ? 'Svar' : 'Trykk for å snu'}</span>
      <span className="flash__text">{flipped ? task.back : task.front}</span>
      {!flipped && <Icon name="refresh" size={22} />}
    </button>
  )
}

export default function TaskView(props) {
  switch (props.task.type) {
    case 'mc':
      return <ChoiceTask {...props} />
    case 'tf':
      return <TrueFalseTask {...props} />
    case 'fill':
      return <FillTask {...props} />
    case 'order':
      return <OrderTask {...props} />
    case 'flash':
      return <FlashTask {...props} />
    default:
      return <p>Ukjent oppgavetype.</p>
  }
}
