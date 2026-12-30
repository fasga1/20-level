import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AppStateProvider } from './context/AppState'
import { ActivitiesPage } from './pages/ActivitiesPage'
import { ActivityPage } from './pages/ActivityPage'
import { HomePage } from './pages/HomePage'
import { PrizesPage } from './pages/PrizesPage'
import { PrintPage } from './pages/PrintPage'
import { PropsPage } from './pages/PropsPage'
import { QuizPage } from './pages/QuizPage'
import { SchedulePage } from './pages/SchedulePage'

export default function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/activities/:id" element={<ActivityPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/props" element={<PropsPage />} />
            <Route path="/prizes" element={<PrizesPage />} />
            <Route path="/print" element={<PrintPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppStateProvider>
  )
}
