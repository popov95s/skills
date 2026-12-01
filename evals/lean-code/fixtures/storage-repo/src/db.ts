export interface Db {
  get(table: string, id: string): Promise<any>
  patch(table: string, id: string, fields: object): Promise<void>
  insert(table: string, row: object): Promise<string>
  query(table: string): { withIndex(i: string, k: object): { all(): Promise<any[]> } }
}
