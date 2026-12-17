import type { Stay } from "../stays/stay"

const canExtendOf = (stay: Stay) => stay.record.kind !== "day"

export const extendStay = (stay: Stay, extraNights: number) => {
  if (!canExtendOf(stay)) return { kind: "notExtendable" } as const
  return { kind: "extended", stayId: stay.record.id, extraNights } as const
}
