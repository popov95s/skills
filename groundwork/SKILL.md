---
name: groundwork
description: Settle a feature before building it, hold every PR to what was settled, and check after release that it works and is useful. Use before planning or building a feature, an integration, a schema change or multi-PR work, when asked to "plan", "design", "spec", "think through" or "interview me", before each PR of planned work, and when a planned feature has shipped. Finds what already exists and which maintained SDKs cover it, asks only what the code can't answer, states what can go wrong, writes a one-page agreement with acceptance criteria, rollout and metrics, and checks each PR and the release against it. Skip for one-file fixes and fully specified small tasks.
---

# Groundwork

## When

| Work | Steps |
| --- | --- |
| One file, or the ask names exactly what to change | Skip this skill |
| A new feature, an integration, a schema change, or more than one PR | All |
| Redoing a design that already exists | All, starting from the current design and the PRs that built it. The agreement says what changes and what stays |
| A PR of work that already has an agreement | 6 |
| I correct you during the build | 7 |
| A planned feature has shipped | 8 |

## Follow the lifecycle

Each stage leaves something behind. Before you start a stage, check the one before it left
its output. If it didn't, go back, or tell me you are skipping it and why. A stage can be one
line for small work, but it is never skipped silently.

| Stage | Step | Leaves behind |
| --- | --- | --- |
| Understand | 1, 2 | What exists, and the reuse table |
| Decide | 3 | Answers, the failures table, and the open questions with your picks |
| Prove | 4 | The spike's result, in numbers |
| Agree | 5 | The agreement approved in chat, then saved with the plan |
| Build | 6 | PRs with "Against the agreement", and the events "Done when" needs |
| Verify | 6 | "Must not change" and the before-merge checks pass |
| Measure | 8 | A met or not-met verdict for each "Done when" row |

## 1 · Read before asking

Read AGENTS.md, the schema and every code path the feature touches, end to end. Read all of
`docs/`: specs, prototypes, personas and earlier plans for this area. Read `git log` and
closed PRs for earlier attempts at the same problem. Never ask what the code or the docs
answer.

Before asking about live data or setup, query the systems you can reach read-only, such as
analytics, logs, error tracking and the vendor's dashboard or API. If you have no access to
one, say so at the top of your reply.

The code can't tell you deployment and contract facts: environment variables, regions and
endpoints, data location, ZDR and other vendor terms, and what the company has signed.
Always ask about these. Never infer them from code.

## 2 · What already exists

Fill this before any design, one row per thing the feature needs. It goes in the plan.

| Need | In the repo | SDK or platform feature | Pick | Why |
| --- | --- | --- | --- | --- |

- Search the repo for the table, field, component, permission, flag, service, agent or
  pipeline that does this or nearly does. Name the file.
- List the analytics, logging and alerting already in place. "Done when" reads from them.
- For a whole capability, such as an outside service, auth, queues, workflows, agent loops,
  chat, sync or a file format, run [sdk-check.md](sdk-check.md).
- Prefer in this order: widen what exists, then an SDK or platform feature, then new code.
  New code needs a reason in the Why column: what the existing thing or the SDK can't do.

## 3 · Ask what the code can't answer

Ask at most three questions per turn. Ask one at a time when the answers depend on each
other. Give each one your recommended answer, and say an open answer is welcome. Hold any
question whose answer depends on what the step 4 spike shows until after the spike. Stop
when the agreement can be written. Settle these, from the code where it can tell you:

- **Who and what.** Who acts, and what they see before and after. A permission and a
  filter are different asks.
- **Useful.** Who looks at each screen or field, and what they decide from it. Don't copy
  a field from another product without naming its job.
- **Done when.** How we will know it works and is useful, and the baseline from data we
  already have. See step 5.
- **Live or not.** Does anyone use this today? If not, no back-compat, fallbacks or
  migrations.
- **End state.** What does the third customer type, file format or channel look like with
  this design?
- **What must not change.** Every current behaviour, column, sort, filter, count and twin
  screen that must stay the same.
- **Scale.** The largest tenant's rows, the writes per transaction, and the platform's
  limits for both.
- **Misuse.** What data it exposes, and which existing permission stops each of these: a
  stranger, another customer, a colleague at the same customer, and our own staff. Check who
  can reach each new endpoint, screen, stored field and incoming webhook, and who can sign up
  for the app it lives in. Whether colleagues see each other's data is my decision, so ask.
- **All at once or phased.** Always my decision, so ask it outright. Recommend all at once in
  one PR, unless one of these holds: a risk only live use can prove, a deploy order that
  forces a split, or a diff too big to review in one sitting. Name which one. Phased means
  the first PR is a thin version that works end to end, and later PRs fill it in.
- **Effort.** Which paths change, and the estimate as the agent's working time plus my time
  to answer, review and test. Never human days, story points or sprints.
- **UI.** Build 2–3 options as one HTML page I open in a browser, side by side, with the
  clicks in the main flow counted under each. Never draw screens, mocks or flows in chat.
  In chat, link the page and give one line per option. Once I pick one, the page shows
  only that one.
- **States.** When something has a status with three or more values, draw a state diagram on
  the HTML page: every state, each allowed move and what triggers it, and the moves that are
  refused. Skip it otherwise.

**State what can go wrong, up front.** Post this table with your first questions, before the
design is settled, so I can react to it. Update it when the design changes.

| What goes wrong | Who notices, and what they see | What we do | Your call? |
| --- | --- | --- | --- |

- Walk the main flow step by step. At each step ask: what if it is slow, fails, runs twice,
  arrives out of order, stops halfway, or is done by someone who shouldn't?
- Include each misuse from above, and each outside service being down or not set up.
- Three to eight rows, the most likely or most harmful first. Each row is specific to this
  feature. "The network fails" is not a row.
- Leave out a row when nobody would notice it and there is nothing to decide. Silent data
  loss, a leak or a wrong permission always stays, even if nobody would notice.
- Mark "yes" only where I have to choose, and give your pick.

## 4 · Prove the risky part

Never skip this silently. The first reply always has a "Riskiest assumption" line: what it is
and how you would prove it, or "none" and why.

Name the one assumption that forces a redesign if it is wrong, such as a platform limit, an
SDK's storage or a render model. Prove it with a throwaway spike on real-sized data, or
with the docs that settle it. Before running a spike, say what it needs, such as API keys,
paid calls or a deployment, and roughly what it costs, and wait for a yes. Then ask: "This
was rebuilt a month later. Why?" Fix the top two answers in the design.

## 5 · Agree in chat, then write it down

Reread this step right before writing. Post the agreement in your reply as Markdown, using
the template below, so I can quote and answer lines in place. Don't write a file for me to
open. When I change something, post only the changed sections, and the whole agreement again
before the final yes. Wait for a yes before code. Screens, flows and diagrams never go in
chat. Put them in an HTML page and link it.

After the yes, write two files in `docs/plans/`, unless the repo keeps plans somewhere else.
If it has more than one plans folder, use the one with the newest plan.

| File | Holds | Size |
| --- | --- | --- |
| `<yyyy-mm-dd>-<feature>.md`, the agreement | The approved text, word for word | Under 60 lines |
| `<yyyy-mm-dd>-<feature>-plan.md` or `.html`, the plan | How we build it | As long as it needs |

The agreement is what each PR is checked against. Write it to be skimmed:

- Decisions are a table: topic, what we use, what we don't, and why. One choice per row,
  numbered in order.
- Never refer to a decision or question by its number alone, in the agreement, the plan,
  a PR or a reply. Name what it is: "CSV upload for invites (D3)", not "D3". I don't
  remember numbers.
- Each cell is up to about eight words. The longer case goes in the plan.
- No lists of names, keys or paths. Say "five new keys" and list them in the plan.
- Open questions never sit inside a decision. They go under "Open", each with my
  recommended answer. Once answered, they become decisions and the question moves to the
  plan.
- No dates, answer logs or run results. They go in the plan. Git keeps the history.
- Count the lines before posting it. Over 60, move detail to the plan.

Everything else goes in the plan: file paths, endpoints, columns, the step 2 table, the
full case against each rejected option, and each PR's scope and estimate. Write the plan as
HTML when it shows screens, flows or diagrams.

**Interfaces.** Post them in the same reply, after the agreement. They don't count toward
its 60 lines, and they are saved in the plan. Cover every new or changed type, function
signature, endpoint, component prop, event shape and table. For each one:

- Show the shape in a short code block: names, fields and signatures, no bodies.
- Say in one line which existing abstraction it extends, or why it is new.
- Each kind is one object or class that carries its facts and behaviour. No `xOf(thing)`
  helpers and no lookup callbacks passed down through layers. If the design needs one,
  it goes in the drawbacks with the reason.
- Add a table with what is good about it and its drawbacks. Drawbacks are concrete: what
  breaks or gets harder with the third variant, at the largest tenant's scale, or for the
  next caller. Name the alternative you'd switch to if a drawback bites.

```markdown
### <name>

<code block: the shape>

Extends: <existing abstraction>, or new because <reason>.

| Good | Drawback | If it bites |
| --- | --- | --- |
| <strength> | <concrete risk> | <alternative> |
```

**Failures and examples.** Post both in the same reply, after the interfaces. They don't count
toward the 60 lines, and they are saved in the plan.

- Failures: only the rows that are new or changed since the first table, then one line
  saying the rest stand as posted. The plan gets the full table.
- Three to five examples with real-looking values, as a Given | When | Then table. Cover the
  main case, the edge case most likely to be argued about, and one refusal. Each one becomes
  a test.

**Rollout.** Goes in the agreement, one line each. If nobody uses it yet, write "Not live,
no rollout needed" and keep only the set-up, try-it and alert lines.

- **First users:** who gets it first, and whether that needs a flag.
- **You set up by hand:** each secret, dashboard setting and webhook, per environment, and
  whether it comes before or after the merge. Write "nothing" if there is none.
- **Try it first:** how I can try the main flow locally or on dev before real users get it.
- **Undo:** the exact step that turns it off, and what happens to data written meanwhile.
- **Undo when:** the number that triggers it, and where it is read.
- **Alert:** the signal and its limit, where it is sent, and the first thing to check. Use the
  alerting we already have. Never alert on something nobody has to act on.

**Never add** story points, sprints, separate decision records, full UML or a long design
document.

**Done when.** Every goal gets at least one "it works" row and one "it's useful" row.

- Each row names the metric, where it is read (CI, logs, traces, analytics) and a number
  that passes.
- Take the baseline from data we already have. If there is none, say so, and the first two
  weeks set it.
- Every event, log field or eval the rows need goes under "New things". Events carry ids
  and counts, never user content.
- Name the check date and what we do if a row fails.

```markdown
# <Feature>

Goal: <one line, user-visible>
Not doing: <list>
Live today: yes | no
Estimate: <agent time>, plus <my time> to answer, review and test
Delivery: all at once | phased, because <reason>
Plan: [<feature> plan](<yyyy-mm-dd>-<feature>-plan.md), written after the yes

## Open

- Q1 **<question>** <option A> or <option B>. I'd pick <A>, because <reason>.

## Decisions

| # | Topic | We use | Not | Why |
| --- | --- | --- | --- | --- |
| D1 | <area> | <choice> | <rejected option, or —> | <main reason> |

## New things

- <every new table, field, flag, permission, endpoint, event, dependency and outside service>

Anything not listed here needs a yes first.

## PRs

1. <title>

## Must not change

- <behaviour>: <the check that proves it>

## Rollout

- First users: <who, and flag or no flag>
- You set up by hand: <secrets and settings, per environment, before or after the merge>
- Try it first: <how, locally or on dev>
- Undo: <step>, data written meanwhile <stays, or is removed how>
- Undo when: <number>, read in <place>
- Alert: <signal and limit> to <channel>. First check: <what>

## Done when

| Check | Metric | Read in | Pass |
| --- | --- | --- | --- |
| Before merge | <test, eval or click-through> | <CI, eval set> | <number> |
| It works | <success or failure rate> | <logs, traces> | <number> |
| It's useful | <adoption, kept vs edited, time saved> | <analytics> | <number, and the baseline> |

Check on: <date>. If a row fails: <next step>.
```

For example, for a made-up bulk invite by CSV:

| Check | Metric | Read in | Pass |
| --- | --- | --- | --- |
| Before merge | Sample files with bad rows import the good rows | CI | All 12 pass |
| It works | Imports that finish without an error | Logs | ≥ 98% |
| It's useful | Invites sent by CSV vs one at a time | Analytics | ≥ 30% within 30 days, baseline 0 |
| It's useful | Invited people who sign in within 7 days | Analytics | No lower than one-at-a-time invites |

## 6 · Before each PR

Read the agreement again, and the plan's part for this PR. Always reread both after a
compaction or in a new session.

- Every decision this PR touches is built as agreed.
- Every interface matches the plan's Interfaces section. A change to one is asked about
  first, with the new shape and its good points and drawbacks.
- Anything in the diff that is not under "New things", or sits outside the agreed paths,
  is removed or asked about.
- The events, logs and evals that this PR's "Done when" rows need ship in this PR.
- The "Must not change" checks and the before-merge rows pass.
- Every agreed example this PR covers is a test, and every failure it covers is handled as
  the table says.
- The undo step works and the alert exists before real users get it.
- For a large PR, a fresh subagent reviews the diff against the agreement only, not style.

Add this to the PR body:

```markdown
## Against the agreement

- Built as agreed: one email per invite (D2), CSV upload for invites (D3).
- Not yet: reminder after three days (D4), in the next PR.
- Differs: <what and why>, or none.
- Done when: <rows this PR makes measurable>.
```

Never build part of a decision and stay quiet about the rest. List each thing left undone by
file and name, with the reason. A review finding you disagree with is listed there too, and I
decide.

## 7 · When I correct you

Update the agreement in the same turn: change the decision or add a new one. Update the
plan when its details change too. If I said the same thing about another feature before,
propose it as a line for the repo's AGENTS.md.

## 8 · After release

On the check date, query each "Done when" row and write the result under it in the
agreement: the number, met or not met, and the next step. If you can't run a query, offer
to schedule the check or tell me what to run.

If the "Undo when" number is reached, at any time, tell me at once with the undo step ready.

A "useful" row that fails means rethink the feature, not polish it. Say so plainly.
