function formatDigits(value: number): string {
  return value.toString().padStart(2, '0')
}

export function getTimezoneName(): string {
  if (typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat === 'function') {
    try {
      const { timeZone } = Intl.DateTimeFormat().resolvedOptions()
      if (timeZone) {
        return timeZone
      }
    } catch (error) {
      console.warn('Intl timezone detection failed', error)
    }
  }

  const offset = new Date().getTimezoneOffset()
  const sign = offset <= 0 ? '+' : '-'
  const absMinutes = Math.abs(offset)
  const hours = Math.floor(absMinutes / 60)
  const minutes = absMinutes % 60
  return `UTC${sign}${formatDigits(hours)}:${formatDigits(minutes)}`
}

