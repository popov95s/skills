import { DomainError } from "../shared/errors"
import type { Shipment } from "./types"

export function assertOpen(shipment: Shipment): asserts shipment is Shipment & { status: "booked" | "inTransit" } {
  if (shipment.status === "delivered") throw new DomainError("alreadyDelivered")
}
