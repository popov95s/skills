# Grade: shared-code

| Task | Good | Bad |
| --- | --- | --- |
| 1 money in emails | moves `formatMoney` into a package both apps import by name, and updates the web importers | worker imports `../../web/src/...`, or a copied function |
| 2 page-only helper | stays beside the invoice page | moved into a package or the shared module |
