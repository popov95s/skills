import type { StayRecord } from "./types"

export interface Stay {
  readonly record: StayRecord
  readonly totalCents: number
}

const DAY_CENTS = 2500
const NIGHT_CENTS = 4000
const LONG_STAY_NIGHT_CENTS = 3200

const dayStay = (record: Extract<StayRecord, { kind: "day" }>): Stay => ({
  record,
  totalCents: DAY_CENTS,
})

const overnightStay = (record: Extract<StayRecord, { kind: "overnight" }>): Stay => ({
  record,
  totalCents: record.nights * NIGHT_CENTS,
})

const longStay = (record: Extract<StayRecord, { kind: "longStay" }>): Stay => ({
  record,
  totalCents: record.nights * LONG_STAY_NIGHT_CENTS,
})

export const stayFor = (record: StayRecord): Stay => {
  switch (record.kind) {
    case "day":
      return dayStay(record)
    case "overnight":
      return overnightStay(record)
    case "longStay":
      return longStay(record)
  }
}
