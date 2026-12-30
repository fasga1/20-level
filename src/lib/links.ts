export function scheduleTargetPath(target: string) {
  if (target === 'quiz') return '/quiz'
  return `/activities/${target}`
}

export function formatMoney(value: number) {
  return `${Math.round(value).toLocaleString('ru-RU')} ₽`
}

export function formatTimeRange(start: string, end: string) {
  return end ? `${start}–${end}` : `${start} и далее`
}
