export type Condition = "unopened" | "opened" | "damaged"

export type ReturnRequest =
  | { kind: "refund"; id: string; orderId: string; storeId: string; amountCents: number; condition: Condition }
  | { kind: "storeCredit"; id: string; orderId: string; storeId: string; amountCents: number; condition: Condition }
  | { kind: "exchange"; id: string; orderId: string; storeId: string; newSku: string; condition: Condition }

export type ReturnStatus = "pending" | "settled" | "waiting"
