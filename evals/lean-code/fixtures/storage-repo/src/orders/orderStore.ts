import type { Db } from "../db"
export const orderStore = {
  get: (db: Db, id: string) => db.get("orders", id),
  setReceiptPdf: (db: Db, id: string, fileId: string) => db.patch("orders", id, { receiptPdfId: fileId }),
  setQuotePdf: (db: Db, id: string, fileId: string) => db.patch("orders", id, { quotePdfId: fileId }),
}
