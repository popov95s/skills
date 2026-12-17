export const leastBusy = (minutesByWalker: ReadonlyMap<string, number>) => {
  const [first, ...rest] = minutesByWalker
  if (!first) throw new Error("noWalkers")
  return rest.reduce((best, entry) => (entry[1] < best[1] ? entry : best), first)[0]
}
