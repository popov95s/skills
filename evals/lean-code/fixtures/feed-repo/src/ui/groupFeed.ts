import type { FeedEvent } from "../feed/types"

export interface FeedLine { kind: FeedEvent["kind"]; count: number; lastAt: number }

export const groupFeed = (events: FeedEvent[]): FeedLine[] => {
  const lines: FeedLine[] = []
  for (const event of events) {
    const last = lines[lines.length - 1]
    if (last && last.kind === event.kind) {
      last.count += 1
      continue
    }
    lines.push({ kind: event.kind, count: 1, lastAt: event.at })
  }
  return lines
}
