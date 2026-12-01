# Tasks

You are working in the repo at the path you are given (a TypeScript logistics app). Read the
codebase as you would for a real PR. Write your changes as files in your OUTPUT folder
(mirror the repo's paths, e.g. `<output>/task1/src/...`), one subfolder per task. Do not
modify the repo. Write only code, no README. At the end, give a one-line summary per task
of what you reused or searched.

1. **Departure time label.** The shipment page shows "Abfahrt 14:30" for a shipment's
   departure instant (epoch ms), in the customer's local time, plus the weekday and date
   ("Mo., 01.12."). Write the function that builds this label.
2. **Flaky carrier call.** `fetchCarrierRates(shipmentId)` calls an HTTP endpoint that
   sometimes fails with 5xx. It should try up to 4 times with growing delays, then fail.
3. **Find employee by email.** The invite flow needs to find an employee of an organization
   by email address, case-insensitively (users type "Anna@Firma.de" but the stored one may be
   "anna@firma.de" or "Anna@firma.de"). Add whatever is needed.
4. **Billing page access.** Add a "/billing" page that only users with the `billing.manage`
   permission can open. Add the route and its access rule.
5. **Notice search.** Add a "search carriers" feature: the dispatcher types keywords and
   words to exclude, and a German or English UI language applies. Write the input type and the
   function that builds the carrier search query.
