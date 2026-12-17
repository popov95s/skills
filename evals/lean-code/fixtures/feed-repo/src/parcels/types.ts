export interface Parcel { id: string; depotId: string; weightGrams: number; status: "booked" | "inTransit" | "delivered"; priceCents: number; loyaltyTier: "none" | "silver" | "gold" }
