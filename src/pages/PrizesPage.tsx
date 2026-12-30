import { BUDGET_LIMIT } from '../data/prizes'
import { useAppState } from '../context/AppState'
import { formatMoney } from '../lib/links'

const KIND_LABEL = {
  main: 'Главный приз',
  small: 'Небольшая награда',
  fun: 'Шуточный приз',
  pack: 'Оформление',
}

const KIND_COLOR = {
  main: '#6d4ad6',
  small: '#b48ce9',
  fun: '#d4a24a',
  pack: '#2c8a64',
}

export function PrizesPage() {
  const { state, updatePrize, resetPrizes } = useAppState()
  const total = state.prizes.reduce((sum, item) => sum + Number(item.price || 0), 0)
  const rest = BUDGET_LIMIT - total

  return (
    <main className="page">
      <div className="page-head spread">
        <div>
          <h1>Призы и бюджет</h1>
          <p className="lead">Подарочные карты — главные призы, свечи и конфеты — небольшие дополнительные награды.</p>
        </div>
        <div className="row no-print">
          <button className="ghost-btn" onClick={() => window.print()}>Печать</button>
          <button className="ghost-btn" onClick={resetPrizes}>Сбросить цены</button>
        </div>
      </div>

      <section className="panel">
        <div className="spread">
          <div>
            <div className="muted">Итого</div>
            <h2 style={{ margin: 0 }}>{formatMoney(total)}</h2>
          </div>
          <div>
            <div className="muted">Лимит {formatMoney(BUDGET_LIMIT)}</div>
            <strong style={{ color: rest < 0 ? 'var(--danger)' : 'var(--ok)' }}>
              {rest < 0 ? `Превышение ${formatMoney(Math.abs(rest))}` : `Остаток ${formatMoney(rest)}`}
            </strong>
          </div>
        </div>
        <div className="budget-bar" style={{ marginTop: 16 }}>
          {state.prizes.map((item) => (
            <span
              key={item.id}
              title={item.name}
              style={{
                width: `${Math.max(0, (item.price / Math.max(total, BUDGET_LIMIT)) * 100)}%`,
                background: KIND_COLOR[item.kind],
              }}
            />
          ))}
        </div>
      </section>

      <div className="grid" style={{ marginTop: 16 }}>
        {state.prizes.map((item) => (
          <article className="card" key={item.id}>
            <span className="tag">{KIND_LABEL[item.kind]}</span>
            <h3>{item.name}</h3>
            <p className="muted">{item.note}</p>
            <p><strong>Куда вручить:</strong> {item.assignedTo}</p>
            <label>
              Цена, ₽
              <input
                className="price-input"
                type="number"
                min={0}
                value={item.price}
                onChange={(event) => updatePrize(item.id, { price: Number(event.target.value) })}
              />
            </label>
          </article>
        ))}
      </div>
    </main>
  )
}
