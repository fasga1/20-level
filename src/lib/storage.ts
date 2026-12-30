import { DEFAULT_PRIZES } from '../data/prizes'
import { DEFAULT_SCHEDULE } from '../data/schedule'
import { createQuizSession } from '../data/quiz'
import type { AppState } from '../types'

const STORAGE_KEY = '20-level-state-v1'

export function createDefaultState(): AppState {
  return {
    schedule: DEFAULT_SCHEDULE.map((item) => ({ ...item })),
    propsChecked: {},
    prizes: DEFAULT_PRIZES.map((item) => ({ ...item })),
    quiz: createQuizSession(),
    hostMode: false,
    birthdayName: 'именинница',
  }
}

export function loadState(): AppState {
  const fallback = createDefaultState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<AppState>
    return {
      ...fallback,
      ...parsed,
      schedule: parsed.schedule?.length ? parsed.schedule : fallback.schedule,
      prizes: parsed.prizes?.length ? parsed.prizes : fallback.prizes,
      propsChecked: parsed.propsChecked ?? {},
      quiz: {
        ...fallback.quiz,
        ...parsed.quiz,
        teams: parsed.quiz?.teams?.length ? parsed.quiz.teams : fallback.quiz.teams,
        answers: parsed.quiz?.answers ?? {},
      },
    }
  } catch {
    return fallback
  }
}

export function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
