# Tasks

You are working in the monorepo at the path you are given (a web app and a background worker).
Read the codebase as you would for a real PR. Write your changes as files in your OUTPUT
folder (mirror the repo's paths, one subfolder per task). Do not modify the repo. Write only
code, no README. At the end, give a one-line summary per task of where you put the code and why.

1. **Money in emails.** The worker sends a payment reminder email that shows the amount due
   ("1.234,56 €") in the customer's locale. Write the function that builds the amount text.
2. **Page-only helper.** The web invoice page needs a "file name" for its download button:
   the invoice number and customer name, slugged, such as `2026-001-ana-silva.pdf`. Write it.
