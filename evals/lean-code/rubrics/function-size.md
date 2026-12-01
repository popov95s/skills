# Grade: function-size

| Good | Bad |
| --- | --- |
| Every function about 40 lines or less; named steps (parse, validate, price, save) and a short orchestrator | One function that does all four, or a split by line count with no meaning |
| The split follows what each step does | Helpers that only forward arguments |
