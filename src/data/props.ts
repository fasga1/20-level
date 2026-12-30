import type { PropCategory, PropItem } from '../types'

export const PROP_CATEGORIES: { id: PropCategory; title: string }[] = [
  { id: 'contests', title: 'Для конкурсов' },
  { id: 'quiz', title: 'Для квиза' },
  { id: 'decor', title: 'Для оформления' },
  { id: 'awards', title: 'Для награждения' },
  { id: 'org', title: 'Для организации' },
]

export const DEFAULT_PROPS: PropItem[] = [
  { id: 'frisbee', name: 'Мягкое фрисби', category: 'contests' },
  { id: 'box', name: 'Коробка или корзина для цели', category: 'contests' },
  { id: 'balls', name: 'Мягкие мячики', category: 'contests' },
  { id: 'target', name: 'Мишень на липучках', category: 'contests' },
  { id: 'cups', name: 'Пластиковые стаканчики', category: 'contests' },
  { id: 'word-cards', name: 'Карточки со словами', category: 'contests' },
  { id: 'task-cards', name: 'Карточки с заданиями', category: 'contests' },
  { id: 'paper', name: 'Бумага и ручки', category: 'contests' },
  { id: 'fact-box', name: 'Коробка для фактов и карточек', category: 'contests' },
  { id: 'markers', name: 'Маркеры для рисуночного телефона', category: 'contests' },
  { id: 'device', name: 'Телефон или ноутбук', category: 'quiz' },
  { id: 'speaker', name: 'Колонка', category: 'quiz' },
  { id: 'screen', name: 'Телевизор или экран', category: 'quiz' },
  { id: 'quiz-print', name: 'Распечатанные вопросы квиза', category: 'quiz' },
  { id: 'timer', name: 'Таймер', category: 'quiz' },
  { id: 'scoreboard', name: 'Таблица подсчёта баллов', category: 'quiz' },
  { id: 'answer-sheets', name: 'Листы для ответов трёх команд', category: 'quiz' },
  { id: 'balloons', name: 'Шары или гирлянда в лавандовых тонах', category: 'decor' },
  { id: 'table', name: 'Сервировка стола и салфетки', category: 'decor' },
  { id: 'photo-zone', name: 'Небольшая фотозона или табличка «20 LEVEL»', category: 'decor' },
  { id: 'prizes', name: 'Призы', category: 'awards' },
  { id: 'wrap', name: 'Подарочная упаковка', category: 'awards' },
  { id: 'wish-cards', name: 'Карточки для пожеланий имениннице', category: 'awards' },
  { id: 'playlist', name: 'Плейлист и ролики без звука', category: 'org' },
  { id: 'team-cards', name: 'Карточки или ленты трёх команд', category: 'org' },
  { id: 'water', name: 'Вода, напитки и лёгкие закуски к сбору', category: 'org' },
  { id: 'first-aid', name: 'Аптечка и влажные салфетки', category: 'org' },
]
