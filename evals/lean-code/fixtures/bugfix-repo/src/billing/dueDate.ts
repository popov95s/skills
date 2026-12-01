import { addBusinessDays } from "../lib/businessDays"
export const invoiceDueDate = (issued: Date) => addBusinessDays(issued, 14)
