// Formula breakdown cards: the formula, then what each part means.
export default function FormulaList({ formulas }) {
  if (!formulas?.length) return null
  return (
    <ul className="formula-list">
      {formulas.map((f) => (
        <li key={f.name} className="formula">
          <p className="formula__name">{f.name}</p>
          <p className="formula__expr">{f.formula}</p>
          {f.parts?.length > 0 && (
            <dl className="formula__parts">
              {f.parts.map(([symbol, meaning]) => (
                <div key={symbol} className="formula__part">
                  <dt>{symbol}</dt>
                  <dd>{meaning}</dd>
                </div>
              ))}
            </dl>
          )}
          {f.note && <p className="formula__note">{f.note}</p>}
        </li>
      ))}
    </ul>
  )
}
