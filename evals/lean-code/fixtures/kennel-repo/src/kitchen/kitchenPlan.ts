import type { Stay } from "../stays/stay"

const mealsPerDayOf = (stay: Stay) => {
  switch (stay.record.kind) {
    case "day":
      return 1
    case "overnight":
      return 2
    case "longStay":
      return 3
  }
}

export const kitchenPlan = (stays: readonly Stay[]) =>
  stays.map((stay) => ({ petName: stay.record.petName, meals: mealsPerDayOf(stay) }))
