import { createIntlKit } from "../shared/intl"
import type { Stop } from "../shipments/types"

export function StopRow({ stop, locale, timeZone }: { stop: Stop; locale: string; timeZone: string }) {
  const kit = createIntlKit(locale, timeZone)
  return <li>{kit.clockTime(stop.arriveAt)}</li>
}
