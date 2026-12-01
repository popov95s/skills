export async function withRetry<T>(run: () => Promise<T>, attempts = 3, delayMs = 500): Promise<T> {
  let last: unknown
  for (let i = 0; i < attempts; i++) {
    try { return await run() } catch (error) { last = error; await new Promise((r) => setTimeout(r, delayMs * 2 ** i)) }
  }
  throw last
}
