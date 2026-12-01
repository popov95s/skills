export type Permission = "shipments.read" | "shipments.write" | "billing.manage"
export interface RouteMeta { path: string; admin?: boolean; permission?: Permission }
export const routes: RouteMeta[] = [
  { path: "/shipments", permission: "shipments.read" },
  { path: "/settings", admin: true },
]
export const canOpen = (route: RouteMeta, user: { isAdmin: boolean; permissions: Permission[] }) =>
  route.admin ? user.isAdmin : route.permission ? user.permissions.includes(route.permission) : true
