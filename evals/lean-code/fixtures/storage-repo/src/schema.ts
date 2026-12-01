export interface Order { id: string; customerId: string; totalCents: number; receiptPdfId?: string; quotePdfId?: string }
export interface StoredFile { id: string; ownerId: string; name: string; bytes: number }
export interface AuditEntry { id: string; actorId: string; action: string; at: number }
