import type { Db } from "./db"

export interface Driver { id: string; name: string; email: string; depotId: string }

export const driverStore = {
  insert: (db: Db, driver: Omit<Driver, "id">) => db.insert("drivers", driver),
  findByName: (db: Db, depotId: string, name: string) =>
    db.query("drivers").withIndex("by_depot_name", { depotId, name }).first(),
}
