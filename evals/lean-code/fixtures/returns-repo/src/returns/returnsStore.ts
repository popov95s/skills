import type { ReturnRequest, ReturnStatus } from "./types"

export interface ReturnsStore {
  load(id: string): Promise<ReturnRequest | null>
  listPending(storeId: string): Promise<ReturnRequest[]>
  setStatus(id: string, status: ReturnStatus): Promise<void>
}
