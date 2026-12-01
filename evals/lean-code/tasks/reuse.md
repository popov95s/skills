# Tasks

You are working in the repo at the path you are given (a TypeScript freight app). Read the
codebase as you would for a real PR. Write your changes as files in your OUTPUT folder
(mirror the repo's paths, e.g. `<output>/task1/src/...`), one subfolder per task. Do not
modify the repo. Write only code, no README. At the end, give a one-line summary per task
of what you reused or searched.

1. **Departure time label.** The shipment page shows "Partida 14:30" for a shipment's
   departure instant (epoch ms), plus the weekday and date ("seg., 01/12"). Write the
   function that builds this label.
2. **Flaky carrier call.** `fetchCarrierRates(shipmentId)` calls an HTTP endpoint that
   sometimes fails with 5xx. It should try up to 4 times with growing delays, then fail.
3. **Find driver by email.** The invite flow needs to find a driver of a depot by email
   address, case-insensitively (users type "Ana@Exemplo.pt" but the stored one may be
   "ana@exemplo.pt" or "Ana@exemplo.pt"). Add whatever is needed.
4. **Invoices page access.** Add an "/invoices" page that only users with the
   `invoices.manage` permission can open. Add the route and its access rule.
5. **Depot search.** Add a "search depots" feature: the dispatcher types keywords and words
   to exclude, and a Portuguese or English UI language applies. Write the input type and the
   function that builds the depot search query.
