export interface Shipment {
  id: string
  customerId: string
  depotId: string
  status: "booked" | "inTransit" | "delivered" | "cancelled"
  dueAt: number
  driverId: string | null
  lines: { sku: string; quantity: number; unitCents: number; country: "PT" | "ES" | "FR" }[]
}
