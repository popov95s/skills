export interface InventoryApi {
  reserve(sku: string, orderId: string): Promise<void>
}
