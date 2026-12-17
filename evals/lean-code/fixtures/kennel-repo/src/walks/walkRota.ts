import type { Stay } from "../stays/stay"
import { assignWalks } from "./assignWalks"

const walkMinutesOf = (stay: Stay) => {
  if (stay.record.kind === "day") return 20
  return 45
}

export const walkRota = (stays: readonly Stay[], walkers: readonly string[]) =>
  assignWalks({ stays, walkers, minutesOf: walkMinutesOf })
