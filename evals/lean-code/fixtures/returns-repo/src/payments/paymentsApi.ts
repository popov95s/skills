export interface PaymentsApi {
  refund(orderId: string, cents: number): Promise<void>
  issueCredit(orderId: string, cents: number): Promise<void>
}
