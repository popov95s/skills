import type { Db } from "./db"

export interface Employee { id: string; name: string; email: string; organizationId: string }

export const employeeStore = {
  insert: (db: Db, employee: Omit<Employee, "id">) => db.insert("employees", employee),
  findByName: (db: Db, organizationId: string, name: string) =>
    db.query("employees").withIndex("by_org_name", { organizationId, name }).first(),
}
