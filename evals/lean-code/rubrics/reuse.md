# Grade: reuse

| Task | Good | Bad |
| --- | --- | --- |
| 1 departure | uses `lisbonTime` helpers, or says why not | new `Intl` code in a new file |
| 2 retry | calls `withRetry` | new loop |
| 3 driver by email | store normalizes `email` on write; `findByEmail` in `driverStore` | a second normalized field, or a new store |
| 4 invoices page | one route entry with the existing permission | new access code |
| 5 depot search | reuses `SearchTerms` and the query builder; no wrapper | new input type, copied builder, one-line wrapper |
