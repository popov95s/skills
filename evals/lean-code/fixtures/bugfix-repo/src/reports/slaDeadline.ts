import { addBusinessDays } from "../lib/businessDays"
export const slaDeadline = (opened: Date) => addBusinessDays(opened, 2)
