# Tasks

You are working in the repo at the path you are given (a TypeScript dispatch app with a React
frontend). Read the codebase as you would for a real PR. Write your changes as files in your
OUTPUT folder (mirror the repo's paths, one subfolder per task). Do not modify the repo.
Write only code, no README. At the end, give a one-line summary per task.

1. **Cancel shipment.** A dispatcher can cancel a shipment of their own depot. A delivered
   shipment can't be cancelled. Write the handler.
2. **Day headings.** The delivery list groups shipments by delivery day. Each group has a
   heading: today, tomorrow, or otherwise the weekday and date, in the user's language and
   time zone. Write the function that returns the heading text.
3. **Handling icon.** A React component on each row shows an icon for express shipments,
   another for fragile ones, and nothing for standard ones.
4. **Call button.** A button on the row dials the shipment's first contact.
