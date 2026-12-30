export type ActivityKind = 'contest' | 'block' | 'org'

export interface Activity {
  id: string
  name: string
  short: string
  category: string
  duration: string
  participants: string
  equipment: string[]
  essence: string
  steps: string[]
  rules: string[]
  scoring: string
  hostTips: string[]
  easier: string[]
  harder: string[]
  kind: ActivityKind
  relatedIds?: string[]
}

export interface ScheduleItem {
  id: string
  start: string
  end: string
  title: string
  summary: string
  target: string
}

export type PropCategory = 'contests' | 'quiz' | 'decor' | 'awards' | 'org'

export interface PropItem {
  id: string
  name: string
  category: PropCategory
}

export type PrizeKind = 'main' | 'small' | 'fun' | 'pack'

export interface PrizeItem {
  id: string
  name: string
  note: string
  price: number
  kind: PrizeKind
  assignedTo: string
}

export interface QuizQuestion {
  id: string
  prompt: string
  answer: string
  hint: string
  points: number
  seconds: number
  hostNote?: string
  editableAnswer?: boolean
}

export interface QuizRound {
  id: string
  title: string
  description: string
  questions: QuizQuestion[]
}

export interface Team {
  id: string
  name: string
  score: number
}

export interface QuizSession {
  started: boolean
  finished: boolean
  roundIndex: number
  questionIndex: number
  revealed: boolean
  awarded: boolean
  birthdayBonusUsed: boolean
  birthdayTeamId: string
  teams: Team[]
  answers: Record<string, string>
}

export interface AppState {
  schedule: ScheduleItem[]
  propsChecked: Record<string, boolean>
  prizes: PrizeItem[]
  quiz: QuizSession
  hostMode: boolean
  birthdayName: string
}
