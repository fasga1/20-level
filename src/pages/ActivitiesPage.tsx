import { Link } from 'react-router-dom'
import { CONTESTS } from '../data/activities'

export function ActivitiesPage() {
  return (
    <main className="page">
      <div className="page-head">
        <h1>Конкурсы и активности</h1>
        <p className="lead">Каждая игра рассчитана на компанию из 12 человек и даёт возможность выйти каждому гостю.</p>
      </div>
      <div className="grid">
        {CONTESTS.map((contest) => (
          <Link className="card" key={contest.id} to={`/activities/${contest.id}`}>
            <span className="tag">{contest.category} · {contest.duration}</span>
            <h3>{contest.name}</h3>
            <p className="muted">{contest.short}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
