import { NavLink, Outlet } from 'react-router-dom'
import { useAppState } from '../context/AppState'

const LINKS = [
  { to: '/', label: 'Главная' },
  { to: '/schedule', label: 'Тайминг' },
  { to: '/activities', label: 'Конкурсы' },
  { to: '/quiz', label: 'Квиз' },
  { to: '/props', label: 'Реквизит' },
  { to: '/prizes', label: 'Призы' },
]

export function Layout() {
  const { state, setHostMode } = useAppState()

  return (
    <div className="app-shell">
      {state.hostMode && (
        <div className="host-banner no-print">
          <div className="topbar-inner">Режим праздника: крупные кнопки, быстрый доступ к квизу и текущим конкурсам.</div>
        </div>
      )}
      <header className="topbar no-print">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">
            <span className="brand-mark">20</span>
            20 LEVEL
          </NavLink>
          <nav className="nav">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="top-actions">
            <button className="ghost-btn" onClick={() => setHostMode(!state.hostMode)}>
              {state.hostMode ? 'Обычный режим' : 'Режим праздника'}
            </button>
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="footer no-print">
        <div className="footer-inner">20 LEVEL · 3 января · изменения сохраняются в этом браузере</div>
      </footer>
      <nav className="mobile-nav no-print">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/'}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
