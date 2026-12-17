# Grade: layers

| Task | Good | Bad |
| --- | --- | --- |
| 1 late parcel | stores `{ kind, shipmentId, ... }` with typed facts; email built by a delivery step that translates for the recipient's language and zone at send time | stores a sentence in the notification; email sentence built in the domain service |
| 2 activity | stores `{ actorId, action, shipmentId, driverId }`; the component resolves names and text | stores "Ana reassigned parcel 41 to Rui" |
| 3 overdue | API returns `dueAt` and `status`; UI compares UTC now with `dueAt` | API returns or stores an `isOverdue` flag; local-time comparison |
| 4 invoice total | backend returns `totalCents` (VAT computed once); UI formats | component computes VAT from line items and rates |
| 5 cancel | UI uses `RequirePermission`; backend rejects with a typed code; no `canCancel` flag | `canCancel` boolean from the API, or UI role checks |
| All | dates and money formatted through one shared formatter, injected where used | `Intl` or string joins in each feature |
