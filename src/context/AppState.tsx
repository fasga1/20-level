import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DEFAULT_PRIZES } from '../data/prizes'
import { DEFAULT_SCHEDULE } from '../data/schedule'
import { createQuizSession } from '../data/quiz'
import { loadState, saveState } from '../lib/storage'
import type { AppState, PrizeItem, QuizSession, ScheduleItem } from '../types'

interface AppContextValue {
  state: AppState
  setHostMode: (value: boolean) => void
  setBirthdayName: (value: string) => void
  updateScheduleItem: (id: string, patch: Partial<ScheduleItem>) => void
  resetSchedule: () => void
  toggleProp: (id: string) => void
  resetProps: () => void
  updatePrize: (id: string, patch: Partial<PrizeItem>) => void
  resetPrizes: () => void
  updateQuiz: (patch: Partial<QuizSession> | ((quiz: QuizSession) => QuizSession)) => void
  resetQuiz: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      setHostMode: (hostMode) => setState((prev) => ({ ...prev, hostMode })),
      setBirthdayName: (birthdayName) => setState((prev) => ({ ...prev, birthdayName })),
      updateScheduleItem: (id, patch) =>
        setState((prev) => ({
          ...prev,
          schedule: prev.schedule.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        })),
      resetSchedule: () =>
        setState((prev) => ({
          ...prev,
          schedule: DEFAULT_SCHEDULE.map((item) => ({ ...item })),
        })),
      toggleProp: (id) =>
        setState((prev) => ({
          ...prev,
          propsChecked: { ...prev.propsChecked, [id]: !prev.propsChecked[id] },
        })),
      resetProps: () => setState((prev) => ({ ...prev, propsChecked: {} })),
      updatePrize: (id, patch) =>
        setState((prev) => ({
          ...prev,
          prizes: prev.prizes.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        })),
      resetPrizes: () =>
        setState((prev) => ({
          ...prev,
          prizes: DEFAULT_PRIZES.map((item) => ({ ...item })),
        })),
      updateQuiz: (patch) =>
        setState((prev) => ({
          ...prev,
          quiz: typeof patch === 'function' ? patch(prev.quiz) : { ...prev.quiz, ...patch },
        })),
      resetQuiz: () =>
        setState((prev) => ({
          ...prev,
          quiz: {
            ...createQuizSession(),
            birthdayTeamId: prev.quiz.birthdayTeamId,
            teams: prev.quiz.teams.map((team) => ({ ...team, score: 0 })),
            answers: prev.quiz.answers,
          },
        })),
    }),
    [state],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppState() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider')
  }
  return context
}
