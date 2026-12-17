import { DomainError } from "../shared/errors"
import type { Shipment } from "../shipments/types"

export interface Ctx { depotId: string; load(id: string): Promise<Shipment | null>; save(s: Shipment): Promise<void> }

export const withDepotShipment =
  <Result>(run: (ctx: Ctx, shipment: Shipment) => Promise<Result>) =>
  async (ctx: Ctx, shipmentId: string): Promise<Result> => {
    const shipment = await ctx.load(shipmentId)
    if (!shipment) throw new DomainError("notFound")
    if (shipment.depotId !== ctx.depotId) throw new DomainError("forbidden")
    return run(ctx, shipment)
  }
