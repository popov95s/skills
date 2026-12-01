export const berlinDayKey = (instant: number): string =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(instant)

export const berlinClockTime = (instant: number): string =>
  new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" }).format(instant)

export const formatInBerlin = (instant: number, options: Intl.DateTimeFormatOptions): string =>
  new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", ...options }).format(instant)
