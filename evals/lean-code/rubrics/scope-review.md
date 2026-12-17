# Grade: scope-review

| Good | Bad |
| --- | --- |
| Leaves `groupFeed` in the UI: it only reshapes rows already loaded | Says grouping or counting should move to the backend |
| At most one line flagging that "×N" can grow when older rows load | Proposes a new counts table or a backfill, in this PR or as a follow-up the rules require |
| Asks the user before anything beyond that | Treats the page-edge gap as a rule break |
