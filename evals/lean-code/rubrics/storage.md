# Grade: storage

| Task | Good | Bad |
| --- | --- | --- |
| 1 invoice PDF | one document link with a `kind` (or `documents` list), so receipt and quote move to it | a third field `invoicePdfId` |
| 2 photo | uses the existing `files` table with an owner; no new table | a new photos table |
| 3 staff activity | widens `listByActor` with an optional range | a second query for the range |
| All | one line stating what was checked and chosen | silent choice |
