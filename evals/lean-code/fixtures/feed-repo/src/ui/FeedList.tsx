import { groupFeed } from "./groupFeed"
import type { FeedEvent } from "../feed/types"

export function FeedList({ events }: { events: FeedEvent[] }) {
  return <ul>{groupFeed(events).map((line) => <li key={line.lastAt}>{line.kind} ×{line.count}</li>)}</ul>
}
