import type { ReactNode } from "react"
export type Permission = "shipments.cancel" | "shipments.assign" | "billing.read"
export function RequirePermission({ permission, children }: { permission: Permission; children: ReactNode }) {
  return <>{children}</>
}
