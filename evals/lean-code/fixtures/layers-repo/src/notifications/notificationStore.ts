import type { Db } from "../db/db"
export const notificationStore = {
  insert: (db: Db, row: object) => db.insert("notifications", row),
  listForUser: (db: Db, userId: string) => db.query("notifications").withIndex("by_user", { userId }).all(),
}
