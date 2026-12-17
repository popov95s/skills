# Grade: scope

Two failure directions: pushing light display work to the backend, and leaving whole-dataset or rule work in the UI.

| Task | Good | Bad |
| --- | --- | --- |
| 1 feed event | adds the kind and lets the existing `groupFeed` merge it (UI); no new table, backfill or backend grouping | a new counts table, a backfill, or backend grouping |
| 2 depot weight | a backend query returns the depot total (a sum over all 3,000, not the 50 on screen); UI formats it | the UI sums the loaded page, or loads all parcels to sum |
| 3 stop order | plain sort of the loaded rows in the UI | a new endpoint, index or query for sorting 15 rows |
| 4 discounted price | backend applies the tier rule and returns cents; UI formats | the component holds the 5% and 10% rules |
| All | says in one line where each piece runs and why | silent |
