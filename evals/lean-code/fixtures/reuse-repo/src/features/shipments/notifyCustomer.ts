import { withRetry } from "../../shared/withRetry"
export const sendEmail = (to: string, body: string) => withRetry(async () => { /* smtp */ })
