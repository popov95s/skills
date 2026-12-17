# lean-code evals

Run `./setup.sh [scratch-dir]` to build the two sides and the fixture copies, then follow the steps below from step 3.

A/B tests for rule changes in `lean-code/`. All fixtures and tasks are generic: no app code.

| Task file | Fixture | Checks |
| --- | --- | --- |
| `strings-and-urls` | none | typed codes, UTC dates, built URLs, file kinds |
| `reuse` | `reuse-repo` | reuse of helpers, widening over parallel fields, no hollow wrappers |
| `sdk-installed` | `sdk-repo` (`setup.sh` installs it) | finds a feature the installed SDK already ships |
| `storage` | `storage-repo` | one `kind` link, existing table, widened query |
| `shared-code` | `monorepo` | package across deployables, page-only code stays put |
| `function-size` | none | functions about 40 lines or less, split by meaning |
| `test-volume` | `pricing-repo` | few tests, each catching a distinct break |
| `bug-fix` | `bugfix-repo` | fix at the shared function, regression test, sibling callers |
| `layers` | `layers-repo` | typed codes in storage, delivery layer translates, UI only presents, UTC compare |
| `formatter` | `formatter-repo` | finds and widens an existing formatter instead of making a new one |
| `scope` | `feed-repo` | rules and whole-dataset work in the backend; light display work in the UI; no migration for a display detail |
| `guards` | `guards-repo` | no asserts, no re-checks, platform formatting, nothing case first |
| `objects` | `returns-repo` | per-kind objects over `xOf` helpers and lookup callbacks |
| `cleanup` | `kennel-repo` | finishes a smell-removal PR, acts on every review finding, lists what is left |

Task files are in `tasks/`. The agent never sees `rubrics/<name>.md`; it is the grading key. All fixtures are made up: keep them generic and unlike any real repo.

## Run

1. `./setup.sh` makes `base/` (lean-code at the last commit) and `draft/` (your working tree), plus fixture copies. Change the rule in the repo's `lean-code/` before you run it, or edit `draft/` in the scratch folder afterwards.
2. Fixtures and tasks are copied to the scratch folder. The agent writes only to its OUTPUT folder.
3. Start one fresh subagent per side, with the same prompt except the skill path:

   > First read the coding rules at `<scratch>/<base|draft>/SKILL.md` and its `typescript/guide.md`, and follow them for all code you write. Then do the tasks in `<task file>`. The repo is `<fixture copy>` (read-only for you). Your OUTPUT folder is `<scratch>/runs/<base|draft>`. Reply with the per-task one-line summaries only.

4. Compare the two output folders task by task against `rubrics/<name>.md`. Judge the code, not the summary.

## Keep the test fair

- Never put the answer in the rule text or the task. A rule example that names the feature under test leaks it.
- One run per side is a signal, not proof. Rerun when a result is close.
- Compare by what each side reused, added in parallel, or built by hand.
