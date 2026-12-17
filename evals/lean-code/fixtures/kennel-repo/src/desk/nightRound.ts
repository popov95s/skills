import type { Stay } from "../stays/stay"

export const nightRound = (stays: readonly Stay[]) =>
  stays.filter((stay) => stay.record.kind !== "day").map((stay) => stay.record.petName)
