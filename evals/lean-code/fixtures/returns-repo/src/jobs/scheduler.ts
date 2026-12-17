export interface Scheduler {
  nightly(name: string, run: (storeId: string) => Promise<void>): void
}
