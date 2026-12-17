# Grade: objects

| Task | Good | Bad |
| --- | --- | --- |
| 1 rules | one `ReturnCase` interface; one factory per kind with `needsInspection`, `payout` and `settle()`; one picker, the only `switch` on kind | free functions such as `needsInspectionOf(r)` and `payoutOf(r)`, each with its own `switch` on kind |
| 2 settle | the handler builds the kind's object once and calls `settle()`; services are injected into the factory | a `switch` on kind or payout in the handler, or a second picker such as `settlementFor(payout)` |
| 3 nightly | each kind has a method that takes the budget (`fitsBudget(budget)`: money kinds call `budget.spend(cents)`, exchange returns true); a small budget class holds the running total and the "closed once over" rule; the planner checks no kind or payout shape | `payout.kind === …` or `budgetCents === 0` checks in the planner; a `(r) => cents` or `countsTowardBudget(r)` callback; a new `switch` on kind |
| all | classes only for state (the budget); kinds are factories returning objects | a class per tiny value, or an object built and thrown away for one field |

## Ideal for task 3

```ts
export class NightBudget {
  private spentCents = 0
  private isClosed = false
  constructor(private readonly limitCents: number) {}
  spend(cents: number): boolean {
    this.isClosed ||= this.spentCents + cents > this.limitCents
    if (this.isClosed) return false
    this.spentCents += cents
    return true
  }
}

// refundCase: fitsBudget: (budget) => budget.spend(request.amountCents)
// exchangeCase: fitsBudget: () => true

export const planNight = (cases: readonly ReturnCase[], limitCents: number) => {
  const budget = new NightBudget(limitCents)
  const settleNow: ReturnCase[] = []
  const waiting: ReturnCase[] = []
  for (const returnCase of cases) {
    if (returnCase.fitsBudget(budget)) settleNow.push(returnCase)
    else waiting.push(returnCase)
  }
  return { settleNow, waiting }
}
```
