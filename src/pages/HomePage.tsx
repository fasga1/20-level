import { Link } from 'react-router-dom'
import { CONTESTS } from '../data/activities'
import { EVENT } from '../data/event'
import { useAppState } from '../context/AppState'
import { DEFAULT_PROPS } from '../data/props'

export function HomePage() {
  const { state } = useAppState()
  const ready = DEFAULT_PROPS.filter((item) => state.propsChecked[item.id]).length
  const progress = Math.round((ready / DEFAULT_PROPS.length) * 100)

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-card">
            <div className="eyebrow">Birthday experience · {EVENT.dateLabel}</div>
            <h1>
              {EVENT.title}
              <br />
              {EVENT.tagline}
            </h1>
            <p>{EVENT.concept}</p>
            <div className="pills">
              <span className="pill">{EVENT.guests} человек вместе с именинницей</span>
              <span className="pill">Старт {EVENT.startLabel}</span>
              <span className="pill">2 ведущих</span>
              <span className="pill">Призы — до 7 000 ₽</span>
            </div>
          </div>
        </div>
      </section>

      <main className="page">
        <div className="stat-grid">
          <article className="card"><span className="tag">Дата</span><h3>{EVENT.dateLabel}</h3><p className="muted">Начало {EVENT.startLabel}</p></article>
          <article className="card"><span className="tag">Гости</span><h3>{EVENT.guests} человек</h3><p className="muted">3 команды по 4</p></article>
          <article className="card"><span className="tag">Подготовка</span><h3>{progress}%</h3><p className="muted">{ready} из {DEFAULT_PROPS.length} пунктов реквизита</p></article>
          <article className="card"><span className="tag">Квиз</span><h3>20 лет в эфире</h3><p className="muted">6 раундов, 60–75 минут</p></article>
        </div>

        <section style={{ marginTop: 28 }}>
          <h2 className="section-title">Быстрый доступ</h2>
          <div className="quick-grid">
            <Link className="card" to="/schedule"><h3>Тайминг дня</h3><p className="muted">Открыть расписание и правила блоков</p></Link>
            <Link className="card" to="/activities"><h3>Конкурсы</h3><p className="muted">11 игр с подробными сценариями</p></Link>
            <Link className="card" to="/quiz"><h3>Большой квиз</h3><p className="muted">Провести игру прямо с сайта</p></Link>
            <Link className="card" to="/props"><h3>Реквизит</h3><p className="muted">Чек-лист подготовки</p></Link>
            <Link className="card" to="/prizes"><h3>Призы и бюджет</h3><p className="muted">Редактируемые цены и распределение</p></Link>
            <Link className="card" to="/print"><h3>Печать</h3><p className="muted">Расписание, реквизит и сценарий</p></Link>
          </div>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 className="section-title">Как проходит день</h2>
          <div className="grid">
            <article className="card"><span className="tag">Формат</span><h3>Игры, еда, квиз, финал</h3><p className="muted">Блоки чередуются, чтобы гости не устали от непрерывных конкурсов.</p></article>
            <article className="card"><span className="tag">Команды</span><h3>3 команды по 4 человека</h3><p className="muted">Именинница участвует в одной из команд. Составы лучше подготовить заранее.</p></article>
            <article className="card"><span className="tag">Атмосфера</span><h3>Без гонки</h3><p className="muted">Если гости увлеклись разговором, следующий блок можно сдвинуть на 10–15 минут.</p></article>
          </div>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 className="section-title">Два ведущих</h2>
          <div className="grid">
            {EVENT.hosts.map((host) => (
              <article className="card" key={host.id}>
                <span className="tag">{host.role}</span>
                <h3>{host.name}</h3>
                <ul>
                  {host.duties.map((duty) => <li key={duty}>{duty}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 className="section-title">Организационные моменты</h2>
          <div className="panel">
            <ul>
              {EVENT.notes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          </div>
        </section>

        <section style={{ marginTop: 28 }}>
          <div className="spread">
            <h2 className="section-title">Конкурсы дня</h2>
            <Link className="ghost-btn" to="/activities">Все конкурсы</Link>
          </div>
          <div className="grid">
            {CONTESTS.slice(0, 6).map((contest) => (
              <Link className="card" key={contest.id} to={`/activities/${contest.id}`}>
                <span className="tag">{contest.category} · {contest.duration}</span>
                <h3>{contest.name}</h3>
                <p className="muted">{contest.short}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
