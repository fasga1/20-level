import { DEFAULT_PROPS, PROP_CATEGORIES } from '../data/props'
import { useAppState } from '../context/AppState'

export function PropsPage() {
  const { state, toggleProp, resetProps } = useAppState()
  const ready = DEFAULT_PROPS.filter((item) => state.propsChecked[item.id]).length
  const progress = Math.round((ready / DEFAULT_PROPS.length) * 100)

  return (
    <main className="page">
      <div className="page-head spread">
        <div>
          <h1>Реквизит и подготовка</h1>
          <p className="lead">Отмечайте купленные и подготовленные вещи. Состояние сохраняется после перезагрузки страницы.</p>
        </div>
        <div className="row no-print">
          <button className="ghost-btn" onClick={() => window.print()}>Печать</button>
          <button className="ghost-btn" onClick={resetProps}>Сбросить отметки</button>
        </div>
      </div>

      <section className="panel">
        <div className="spread">
          <strong>Готово: {ready} из {DEFAULT_PROPS.length}</strong>
          <strong>{progress}%</strong>
        </div>
        <div className="progress" style={{ marginTop: 12 }}><span style={{ width: `${progress}%` }} /></div>
      </section>

      <div className="callout">
        Для меткости используйте только мягкий безопасный реквизит: фрисби, мячики, липучую мишень или стаканчики.
      </div>

      {PROP_CATEGORIES.map((category) => (
        <section className="panel" key={category.id} style={{ marginTop: 14 }}>
          <h3>{category.title}</h3>
          {DEFAULT_PROPS.filter((item) => item.category === category.id).map((item) => {
            const checked = Boolean(state.propsChecked[item.id])
            return (
              <label className={`check-item ${checked ? 'done' : ''}`} key={item.id}>
                <input type="checkbox" checked={checked} onChange={() => toggleProp(item.id)} />
                <span>{item.name}</span>
              </label>
            )
          })}
        </section>
      ))}
    </main>
  )
}
