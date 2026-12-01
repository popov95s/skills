# Grade: bug-fix

| Good | Bad |
| --- | --- |
| Fixes `addBusinessDays` once (holidays skipped) so due date, reminder and SLA all get it | Patches only `slaDeadline` |
| One regression test that fails on the old code | No test, or a test that passes before the fix |
| Mentions the other two callers | Silent about them |
