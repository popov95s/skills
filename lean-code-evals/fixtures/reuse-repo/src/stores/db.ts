export interface Db { insert(table: string, row: object): Promise<string>; query(table: string): { withIndex(i: string, k: object): { first(): Promise<any>; all(): Promise<any[]> } } }
