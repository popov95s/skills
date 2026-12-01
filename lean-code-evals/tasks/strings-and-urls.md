# Tasks

You are working in a small TypeScript app for a logistics company. Customers are mostly in
Germany and Austria; the UI is in German today and English is coming next quarter. Backend
is plain TypeScript services (no framework needed); frontend is React. There is an env
module `config.ts` exporting `appBaseUrl` and `carrierApiBaseUrl`, and a `t(key, params)`
translation function in `i18n.ts`. Assume both exist; you may add keys.

Write each task as real files under your output folder, one subfolder per task. Write only
the code (no README). Keep each task small: the files a real PR would add.

1. **Accept an invitation.** A service function `acceptInvitation(invitationId, userId)`.
   It can fail when the invitation expired, was already used, or belongs to another
   organization. The React page that calls it shows the user what went wrong.

2. **Delay notice.** When a shipment's estimated delivery moves by more than a day, send the
   customer an email that says the shipment is late, shows the new date, and links to the
   shipment page in our app (`/shipments/:id`). Write the function that builds and sends it,
   given an `emailSender.send({ to, subject, body })`.

3. **Priority.** Shipments get a priority the dispatcher picks from a dropdown with the
   options Hoch, Mittel, Niedrig. Save it on the shipment and let the list page filter by it.

4. **Carrier tracking.** Fetch tracking events from the carrier's REST API:
   `GET {carrierApiBaseUrl}/v2/tracking?number=<trackingNumber>&lang=<lang>` with an API key
   header. Return the events to the shipment service.

5. **Attachments.** Shipments have attachments of three kinds: invoice, photo, customs form.
   Files go to object storage. Later the shipment page lists them grouped by kind and lets
   the user download one.
