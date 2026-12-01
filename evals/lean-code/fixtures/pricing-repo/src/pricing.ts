export type Band = { upToKg: number; centsPerKg: number }
export const BANDS: Band[] = [{ upToKg: 5, centsPerKg: 300 }, { upToKg: 20, centsPerKg: 220 }, { upToKg: Infinity, centsPerKg: 150 }]

export function priceFor(weightKg: number, bands: Band[] = BANDS): number {
  if (weightKg <= 0) throw new Error("weight must be positive")
  const band = bands.find((b) => weightKg <= b.upToKg)!
  return Math.round(weightKg * band.centsPerKg)
}

export function withSurcharge(cents: number, country: string): number {
  const rate = country === "PT" ? 0 : country === "ES" ? 0.08 : 0.2
  return Math.round(cents * (1 + rate))
}

export function applyDiscount(cents: number, percent: number): number {
  if (percent < 0 || percent > 50) throw new Error("discount out of range")
  return Math.round(cents * (1 - percent / 100))
}
