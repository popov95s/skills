import { addBusinessDays } from "../lib/businessDays"
export const reminderDate = (due: Date) => addBusinessDays(due, 3)
