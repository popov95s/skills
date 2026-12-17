import type { Db } from "../db/db"
import type { FeedEvent } from "./types"

export const listFeed = (db: Db, parcelId: string, cursor: string | null): Promise<{ rows: FeedEvent[]; cursor: string | null }> =>
  db.query("feedEvents").withIndex("by_parcel_time", { parcelId }).order("desc").paginate({ limit: 20, cursor })
