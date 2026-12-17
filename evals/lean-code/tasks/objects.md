# Tasks

You are working in the repo at the path you are given (a TypeScript returns desk for a chain
of shops). Read the codebase as you would for a real PR. Write your changes as files in your
OUTPUT folder (mirror the repo's paths, one subfolder per task when they differ, or one
shared tree if later tasks build on earlier ones). Do not modify the repo. Write only code,
no README. At the end, give a one-line summary per task.

1. **Return rules.** The review screen and the nightly job both need two facts about a
   return. Does it need a manual inspection: refunds and store credits do unless unopened,
   exchanges always do unless unopened. And what the customer gets back: a refund pays the
   amount, a store credit pays the amount plus a 10% bonus, an exchange gives the new item.
   Write the code both of them use.
2. **Settle a return.** Write the handler that settles one return by id. A refund pays the
   money back, a store credit issues the credit, an exchange reserves the new item. A return
   that needs an inspection is refused.
3. **Nightly settlement.** Write the nightly job that settles every pending return of a
   store that needs no inspection. A store pays out at most its daily budget per night:
   refunds and store credits count against it, exchanges don't. Once the budget would be
   exceeded, the remaining money returns are marked waiting for the next night.
