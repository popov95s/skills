import { formatMoney } from "./utils/formatMoney"
export const InvoiceRow = ({ cents }: { cents: number }) => <td>{formatMoney(cents, "EUR", "pt-PT")}</td>
