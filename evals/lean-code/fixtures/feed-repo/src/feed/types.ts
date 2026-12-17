export interface FeedEvent { id: string; parcelId: string; kind: "scanned" | "rerouted" | "delayed"; at: number }
