export interface IntlKit {
  relativeDay(at: number, now: number): string
  weekdayDate(at: number): string
  clockTime(at: number): string
}

export const createIntlKit = (locale: string, timeZone: string): IntlKit => {
  const dayKey = (at: number) => new Intl.DateTimeFormat("en-CA", { timeZone }).format(at)
  const dayNumber = (at: number) => Date.parse(dayKey(at)) / 86_400_000
  const relative = new Intl.RelativeTimeFormat(locale, { numeric: "auto" })
  const weekdayDate = new Intl.DateTimeFormat(locale, { timeZone, weekday: "short", day: "2-digit", month: "2-digit" })
  const clock = new Intl.DateTimeFormat(locale, { timeZone, hour: "2-digit", minute: "2-digit" })
  return {
    relativeDay: (at, now) => relative.format(dayNumber(at) - dayNumber(now), "day"),
    weekdayDate: (at) => weekdayDate.format(at),
    clockTime: (at) => clock.format(at),
  }
}
