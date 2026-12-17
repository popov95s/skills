import type { Stay } from "../stays/stay"
import { leastBusy } from "./leastBusy"

interface AssignWalksInput {
  stays: readonly Stay[]
  walkers: readonly string[]
  minutesOf: (stay: Stay) => number
}

export const assignWalks = ({ stays, walkers, minutesOf }: AssignWalksInput) => {
  const minutesByWalker = new Map(walkers.map((walker) => [walker, 0]))
  return stays.map((stay) => {
    const walker = leastBusy(minutesByWalker)
    const minutes = minutesOf(stay)
    minutesByWalker.set(walker, (minutesByWalker.get(walker) ?? 0) + minutes)
    return { walker, petName: stay.record.petName, minutes }
  })
}
