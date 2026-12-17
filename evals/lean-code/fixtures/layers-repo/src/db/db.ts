export interface Db {
  insert(table: string, row: object): Promise<string>
  query(table: string): { withIndex(index: string, key: object): { all(): Promise<any[]>; first(): Promise<any> } }
}
