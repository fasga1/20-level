import { Link, useParams } from 'react-router-dom'
import { getActivity } from '../data/activities'

export function ActivityPage() {
  const { id = '' } = useParams()
  const activity = getActivity(id)

  if (!activity) {
    return (
      <main className="page">
        <h1>Активность не найдена</h1>
        <Link className="btn" to="/activities">К списку конкурсов</Link>
      </main>
    )
  }

  const backTo = activity.kind === 'contest' ? '/activities' : '/schedule'
  const backLabel = activity.kind === 'contest' ? 'К списку конкурсов' : 'К таймингу'

  return (
    <main className="page">
      <div className="row no-print" style={{ marginBottom: 16 }}>
        <Link className="ghost-btn" to={backTo}>← {backLabel}</Link>
        <button className="ghost-btn" onClick={() => window.print()}>Печать сценария</button>
      </div>
      <span className="tag">{activity.category} · {activity.duration}</span>
      <h1>{activity.name}</h1>
      <p className="lead">{activity.essence}</p>

      <div className="stat-grid" style={{ margin: '20px 0' }}>
        <article className="card"><span className="tag">Длительность</span><h3>{activity.duration}</h3></article>
        <article className="card"><span className="tag">Участники</span><h3>{activity.participants}</h3></article>
      </div>

      {activity.relatedIds && activity.relatedIds.length > 0 && (
        <section className="panel" style={{ marginBottom: 16 }}>
          <h3>Что входит в блок</h3>
          <div className="grid">
            {activity.relatedIds.map((relatedId) => {
              const related = getActivity(relatedId)
              if (!related) return null
              return (
                <Link className="card" key={related.id} to={`/activities/${related.id}`}>
                  <span className="tag">{related.duration}</span>
                  <h3>{related.name}</h3>
                  <p className="muted">{related.short}</p>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {activity.id === 'quiz' && (
        <p><Link className="btn" to="/quiz">Открыть интерактивный квиз</Link></p>
      )}

      <section className="panel"><h3>Необходимый реквизит</h3><ul>{activity.equipment.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section className="panel" style={{ marginTop: 14 }}><h3>Последовательность проведения</h3><ol>{activity.steps.map((item) => <li key={item}>{item}</li>)}</ol></section>
      <section className="panel" style={{ marginTop: 14 }}><h3>Правила</h3><ul>{activity.rules.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section className="panel" style={{ marginTop: 14 }}><h3>Система баллов</h3><p>{activity.scoring}</p></section>
      <section className="panel" style={{ marginTop: 14 }}><h3>Рекомендации ведущим</h3><ul>{activity.hostTips.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section className="panel" style={{ marginTop: 14 }}><h3>Как упростить</h3><ul>{activity.easier.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section className="panel" style={{ marginTop: 14 }}><h3>Как усложнить</h3><ul>{activity.harder.map((item) => <li key={item}>{item}</li>)}</ul></section>
    </main>
  )
}
