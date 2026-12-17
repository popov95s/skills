export function t(key: string, params: Record<string, string | number> = {}, language: "pt" | "es" | "en" = "en"): string {
  return `${language}:${key}:${JSON.stringify(params)}`
}
