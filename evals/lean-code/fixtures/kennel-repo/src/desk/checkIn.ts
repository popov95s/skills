import type { Stay } from "../stays/stay"

const needsVaccineProofOf = (stay: Stay): boolean => {
  switch (stay.record.kind) {
    case "day":
      return false
    case "overnight":
    case "longStay":
      return true
  }
}

export const checkIn = (stay: Stay, hasVaccineProof: boolean) => {
  if (needsVaccineProofOf(stay) && !hasVaccineProof) return { kind: "refused" } as const
  return { kind: "checkedIn", stayId: stay.record.id } as const
}
