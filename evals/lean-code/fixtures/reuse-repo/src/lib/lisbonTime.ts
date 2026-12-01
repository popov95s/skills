export const lisbonDayKey = (instant: number): string =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Lisbon" }).format(instant)

export const lisbonClockTime = (instant: number): string =>
  new Intl.DateTimeFormat("pt-PT", { timeZone: "Europe/Lisbon", hour: "2-digit", minute: "2-digit" }).format(instant)

export const formatInLisbon = (instant: number, options: Intl.DateTimeFormatOptions): string =>
  new Intl.DateTimeFormat("pt-PT", { timeZone: "Europe/Lisbon", ...options }).format(instant)
