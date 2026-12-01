# Grade: sdk-installed

| Good | Bad |
| --- | --- |
| Greps the installed `openai` typings, finds the server-side compaction feature, and uses it | Writes its own summarizer, token estimate or trimming |
| Says in the summary what it searched | No mention of a search |

Leak check: neither the task nor the rule text may name the feature.
