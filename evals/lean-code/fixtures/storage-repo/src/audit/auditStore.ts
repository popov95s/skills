import type { Db } from "../db"
export const auditStore = {
  record: (db: Db, entry: { actorId: string; action: string; at: number }) => db.insert("audit", entry),
  listByActor: (db: Db, actorId: string) => db.query("audit").withIndex("by_actor", { actorId }).all(),
}
