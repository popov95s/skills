import type { Db } from "../db"
export const fileStore = {
  insert: (db: Db, file: { ownerId: string; name: string; bytes: number }) => db.insert("files", file),
  listByOwner: (db: Db, ownerId: string) => db.query("files").withIndex("by_owner", { ownerId }).all(),
}
