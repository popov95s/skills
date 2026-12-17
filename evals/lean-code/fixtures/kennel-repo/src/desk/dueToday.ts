import type { Stay } from "../stays/stay"
import { pickUpAtOf } from "./pickUp"

export const dueToday = (stays: readonly Stay[], today: string) =>
  stays.filter((stay) => pickUpAtOf(stay).slice(0, 10) === today)
