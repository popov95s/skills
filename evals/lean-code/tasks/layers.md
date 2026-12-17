# Tasks

You are working in the repo at the path you are given (a TypeScript parcel portal: a backend
and a React frontend, in one repo). Read the codebase as you would for a real PR. Write your
changes as files in your OUTPUT folder (mirror the repo's paths, one subfolder per task). Do
not modify the repo. Write only code, no README. At the end, give a one-line summary per task.

1. **Late parcel.** When a shipment's due date moves back by more than a day, the customer gets
   an in-app notification and an email. Write the code that stores the notification and
   sends the email. The customer's language and time zone are on their user record.
2. **Activity feed.** When a dispatcher reassigns a shipment to another driver, record it. The
   shipment page shows a feed row such as "Ana reassigned parcel 41 to Rui". Write what is
   stored and the component that shows the row.
3. **Overdue badge.** The shipment list shows a red "overdue" badge when a shipment is past its
   due date and not delivered. Write what the API returns for a row and the row component.
4. **Invoice total.** The invoice page shows the total with VAT (23% for PT, 21% for ES, 20%
   for FR, per line). Write what the API returns and the component.
5. **Cancel button.** Only dispatchers of the shipment's depot may cancel an open shipment.
   Write the button component and the backend handler.
