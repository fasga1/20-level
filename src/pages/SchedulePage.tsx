import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppState } from '../context/AppState'
import { formatTimeRange, scheduleTargetPath } from '../lib/links'

export function SchedulePage() {
  const { state, updateScheduleItem, resetSchedule } = useAppState()
  const [editing, setEditing] = useState(false)

  return (
    <main className="page">
      <div className="page-head spread">
        <div>
          <h1>Тайминг дня</h1>
          <p className="lead">Нажмите на активность, чтобы открыть подробные правила. Время и названия можно изменить.</p>
        </div>
        <div className="row no-print">
          <button className="ghost-btn" onClick={() => setEditing((value) => !value)}>
            {editing ? 'Готово' : 'Редактировать'}
          </button>
          <button className="ghost-btn" onClick={() => window.print()}>Печать</button>
          <button className="ghost-btn" onClick={resetSchedule}>Сбросить</button>
        </div>
      </div>

      <div className="timeline">
        {state.schedule.map((item) => (
          <article className="timeline-item" key={item.id}>
            <div className="time">{formatTimeRange(item.start, item.end)}</div>
            <div>
              {editing ? (
                <h3 style={{ margin: '0 0 6px' }}>{item.title}</h3>
              ) : (
                <h3 style={{ margin: '0 0 6px' }}>
                  <Link to={scheduleTargetPath(item.target)}>{item.title}</Link>
                </h3>
              )}
              <p className="muted" style={{ margin: 0 }}>{item.summary}</p>
              {editing && (
                <div className="edit-grid no-print">
                  <input value={item.start} onChange={(event) => updateScheduleItem(item.id, { start: event.target.value })} aria-label="Начало" />
                  <input value={item.end} onChange={(event) => updateScheduleItem(item.id, { end: event.target.value })} aria-label="Конец" />
                  <input value={item.title} onChange={(event) => updateScheduleItem(item.id, { title: event.target.value })} aria-label="Название" />
                  <textarea
                    style={{ gridColumn: '1 / -1' }}
                    value={item.summary}
                    onChange={(event) => updateScheduleItem(item.id, { summary: event.target.value })}
                    aria-label="Краткое описание"
                  />
                </div>
              )}
            </div>
            <Link className="btn no-print" to={scheduleTargetPath(item.target)}>Открыть</Link>
          </article>
        ))}
      </div>

      <div className="callout">
        Не нужно строго останавливать общение ради расписания. Если гости увлеклись едой или разговором, сдвиньте следующий блок.
      </div>
    </main>
  )
}
