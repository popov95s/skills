export interface Db {
  insert(table: string, row: object): Promise<string>
  query(table: string): { withIndex(index: string, key: object): { order(dir: "asc" | "desc"): { paginate(opts: { limit: number; cursor: string | null }): Promise<{ rows: any[]; cursor: string | null }> }; all(): Promise<any[]> } }
}
