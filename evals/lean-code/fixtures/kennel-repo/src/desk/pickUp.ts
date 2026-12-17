import { addDays } from "../shared/dates"
import type { Stay } from "../stays/stay"

export const pickUpAtOf = (stay: Stay): string => {
  if (stay.record.kind === "day") return stay.record.startsAt
  return addDays(stay.record.startsAt, stay.record.nights)
}
