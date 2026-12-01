# lean-code evals

Run `./setup.sh [scratch-dir]` to build the two sides and the fixture copies, then follow the steps below from step 3.

A/B tests for rule changes in `lean-code/`. All fixtures and tasks are generic: no app code.

| Task file | Fixture | Checks |
| --- | --- | --- |
| `tasks/strings-and-urls.md` | none (agent writes from scratch) | typed codes, UTC dates, built URLs, file kinds |
| `tasks/reuse.md` | `fixtures/reuse-repo` | reuse of helpers, widening over parallel fields, no hollow wrappers |
| `tasks/sdk-installed.md` | `fixtures/sdk-repo` (`setup.sh` installs it) | finds a feature the installed SDK already ships |

## Run

1. `./setup.sh` makes `base/` (lean-code at the last commit) and `draft/` (your working tree), plus fixture copies. Change the rule in the repo's `lean-code/` before you run it, or edit `draft/` in the scratch folder afterwards.
2. Fixtures and tasks are copied to the scratch folder. The agent writes only to its OUTPUT folder.
3. Start one fresh subagent per side, with the same prompt except the skill path:

   > First read the coding rules at `<scratch>/<base|draft>/SKILL.md` and its `typescript/guide.md`, and follow them for all code you write. Then do the tasks in `<task file>`. The repo is `<fixture copy>` (read-only for you). Your OUTPUT folder is `<scratch>/runs/<base|draft>`. Reply with the per-task one-line summaries only.

4. Compare the two output folders task by task. Judge the code, not the summary.

## Keep the test fair

- Never put the answer in the rule text or the task. A rule example that names the feature under test leaks it.
- One run per side is a signal, not proof. Rerun when a result is close.
- Compare by what each side reused, added in parallel, or built by hand.
