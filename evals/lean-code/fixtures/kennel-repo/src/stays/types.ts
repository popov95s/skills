export type StayRecord =
  | { kind: "day"; id: string; petName: string; startsAt: string }
  | { kind: "overnight"; id: string; petName: string; startsAt: string; nights: number }
  | { kind: "longStay"; id: string; petName: string; startsAt: string; nights: number; vetPhone: string }
