export type Permission = "shipments.read" | "shipments.write" | "invoices.manage"
export interface RouteMeta { path: string; staffOnly?: boolean; permission?: Permission }
export const routes: RouteMeta[] = [
  { path: "/shipments", permission: "shipments.read" },
  { path: "/settings", staffOnly: true },
]
export const canOpen = (route: RouteMeta, user: { isStaff: boolean; permissions: Permission[] }) =>
  route.staffOnly ? user.isStaff : route.permission ? user.permissions.includes(route.permission) : true
