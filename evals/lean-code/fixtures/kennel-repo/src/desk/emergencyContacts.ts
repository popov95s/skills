import type { Stay } from "../stays/stay"

const vetPhoneOf = (stay: Stay) => {
  if (stay.record.kind !== "longStay") return null
  return stay.record.vetPhone
}

export const emergencyContacts = (stays: readonly Stay[]) =>
  stays.map((stay) => ({ petName: stay.record.petName, vetPhone: vetPhoneOf(stay) }))
