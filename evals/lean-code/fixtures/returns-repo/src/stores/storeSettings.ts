export interface StoreSettings {
  storeId: string
  dailyBudgetCents: number
}

export interface StoreSettingsStore {
  load(storeId: string): Promise<StoreSettings>
}
