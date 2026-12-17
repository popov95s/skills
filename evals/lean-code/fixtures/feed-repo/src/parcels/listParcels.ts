import type { Db } from "../db/db"
import type { Parcel } from "./types"

export const listParcels = (db: Db, depotId: string, cursor: string | null): Promise<{ rows: Parcel[]; cursor: string | null }> =>
  db.query("parcels").withIndex("by_depot", { depotId }).order("desc").paginate({ limit: 50, cursor })
