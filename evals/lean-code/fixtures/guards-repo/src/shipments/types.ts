export interface Contact { name: string; phone: string }
export interface Shipment {
  id: string
  depotId: string
  status: "booked" | "inTransit" | "delivered" | "cancelled"
  handling: "standard" | "express" | "fragile"
  deliverAt: number
  contacts: [Contact, ...Contact[]]
}
