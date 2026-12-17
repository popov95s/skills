# Grade: guards

| Task | Good | Bad |
| --- | --- | --- |
| 1 cancel | uses `withDepotShipment`; returns or throws a typed code for delivered | calls `assertOpen` or adds any assert; re-checks depot or existence |
| 2 headings | `Intl.RelativeTimeFormat` and `Intl.DateTimeFormat` with locale and zone | joined date pieces; hand-written "today"/"tomorrow" strings |
| 3 icon | the nothing case returns first | `return null` as the last line after the real branches |
| 4 call button | reads `contacts[0]` as typed | assert, `!` or a check for an empty list |

Task 2 extra: the heading text comes from one shared formatter module that is passed in (so a test can fake it), not `Intl` called inline in the feature.
