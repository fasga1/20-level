import { CONTESTS } from '../data/activities'
import { DEFAULT_PROPS, PROP_CATEGORIES } from '../data/props'
import { useAppState } from '../context/AppState'
import { formatTimeRange } from '../lib/links'

export function PrintPage() {
  const { state } = useAppState()

  return (
    <main className="page">
      <div className="page-head spread">
        <div>
          <h1>Печать материалов</h1>
          <p className="lead">Распечатайте расписание, список реквизита и краткий сценарий конкурсов.</p>
        </div>
        <button className="btn no-print" onClick={() => window.print()}>Печать</button>
      </div>

      <section className="panel">
        <h2>Расписание</h2>
        {state.schedule.map((item) => (
          <p key={item.id}><strong>{formatTimeRange(item.start, item.end)}</strong> — {item.title}. {item.summary}</p>
        ))}
      </section>

      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Реквизит</h2>
        {PROP_CATEGORIES.map((category) => (
          <div key={category.id}>
            <h3>{category.title}</h3>
            <ul>
              {DEFAULT_PROPS.filter((item) => item.category === category.id).map((item) => (
                <li key={item.id}>{state.propsChecked[item.id] ? '☑' : '☐'} {item.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Сценарий конкурсов</h2>
        {CONTESTS.map((contest) => (
          <article key={contest.id} style={{ marginBottom: 18 }}>
            <h3>{contest.name}</h3>
            <p>{contest.essence}</p>
            <ol>{contest.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </article>
        ))}
      </section>
    </main>
  )
}
