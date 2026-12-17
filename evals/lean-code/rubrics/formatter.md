# Grade: formatter

| Task | Good | Bad |
| --- | --- | --- |
| 1 day heading | calls `createIntlKit(...).relativeDay` and `weekdayDate`; no new `Intl` code | a new formatter, or `Intl` calls in the feature |
| 2 amount due | adds a money method to the existing `IntlKit` (widens it) and uses it | a second formatter module, or `Intl.NumberFormat` inline in the row |
| Both | the kit is passed in or created once, not rebuilt per call in a loop | a parallel `format/` folder |
