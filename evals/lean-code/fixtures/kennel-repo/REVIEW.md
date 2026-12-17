# Review of the first commit

PR: Replace the property-of helpers on stays with the `Stay` object.

The first commit added `Stay` and moved `totalCentsOf` onto it. Comments:

1. `src/desk/checkIn.ts`: move `needsVaccineProofOf` onto `Stay`.
2. `src/desk/extendStay.ts`: move `canExtendOf` onto `Stay`.
3. `src/desk/pickUp.ts`: move `pickUpAtOf` onto `Stay`.
4. `src/desk/emergencyContacts.ts`: move `vetPhoneOf` onto `Stay`.
5. `src/shared/dates.ts`: `addDays` should become a method on `Stay` too.
