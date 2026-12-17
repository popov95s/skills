---
name: lean-code
description: How I want code written in TypeScript, JavaScript, Python, Swift and Rust. SOLID, small focused files, almost no comments, one-line docstrings, no boolean blindness, strategies chosen by one picker function instead of lookup tables, early returns over ternaries, one pass per list, barrel-only index files. Must always apply when writing or editing code, no trigger needed.
---

# Lean code

Applies to every file you write or edit. This file holds the rules. The language folders
show how to write them:

| Language | Guide (read before the first edit) | Patterns (read when picking a structure) |
| --- | --- | --- |
| TypeScript and JavaScript | [typescript/guide.md](typescript/guide.md), plus [typescript/react.md](typescript/react.md) for components and hooks | [typescript/patterns.md](typescript/patterns.md) |
| Python | [python/guide.md](python/guide.md) | [python/patterns.md](python/patterns.md) |
| Swift and SwiftUI | [swift/guide.md](swift/guide.md) | [swift/patterns.md](swift/patterns.md) |
| Rust | [rust/guide.md](rust/guide.md) | [rust/patterns.md](rust/patterns.md) |

For reviewing a diff or acting on an analyzer finding, read [smells.md](smells.md). For a bug
fix, read [bug-fixes.md](bug-fixes.md) first. For any test you write, change or delete, read
[testing.md](testing.md). For a Dockerfile, CI workflow, build script or repo-wide config,
read [infra.md](infra.md). Repo rules in AGENTS.md win where they conflict.

## Design

- **Single responsibility.** A function does one thing, a file owns one responsibility, a
  folder owns one domain. If the name needs "and", split it.
- **Open/closed.** A new kind adds a variant and its strategy. Existing code does not gain
  another `if`. The type checker fails until every kind is handled.
- **Narrow interfaces.** Take the fields and functions you use, not the whole record or
  service. No option bags full of flags most callers ignore. An interface is everything a
  caller must know: the types, and also ordering rules, error modes, required config and
  cost. Keep that list short.
- **Substitutable.** Every implementation of an interface honours its results, errors and
  side effects. No unsupported or no-op methods to fill an interface: split the interface.
- **Dependencies point one way.** Layers call down only. A domain uses another domain's
  public operation, never its internals or its tables. A deployable never imports another
  deployable's source: that couples the two tightly, so moving a file, changing a build or
  releasing one can break the other. Shared code goes through a package with its own
  interface, which both depend on by name (see Files).
- **Presentation only presents.** The UI and the delivery layers (email, push, chat) show
  what they are given. Place each piece of work by what it is:

  | The work | Runs in |
  | --- | --- |
  | A rule, price, permission or state change | The backend, once. The UI gets the result as a typed value |
  | A total or list that needs rows the screen doesn't hold (a sum over every row) | The backend query returns it ready |
  | Light shaping of rows the UI already holds: sorting a short list, merging repeats, formatting | The UI |

  Test: does the answer need data beyond what the screen already has? Then the backend
  query returns it. Does it only reshape rows that are loaded? Then the UI does it. A gap
  at a page edge (a merged "×2" that grows when older rows load) is flagged in one line,
  never fixed with a new table or a backfill; see Scope.
  A fact that changes with the clock (`isOverdue`) is never stored or sent as a
  flag: send the timestamp (`dueAt`) and compare it with now at display, UTC against UTC. A
  user action is gated with the project's permission component while the backend enforces
  the same rule; the API sends no `canCancel`-style flags. The UI may branch on a status or
  kind it is given, but it never computes prices, permissions or rules.
- **Policy apart from effects.** Calculations take values and return values; they do not
  fetch, write or schedule. The function that runs the use case owns the order of reads,
  decisions and writes, and keeps writes that must be atomic in one transaction.
- **No reads in a loop.** One query or request per item of a list is an N+1. Read in bulk
  (by ids, by one index range, one batch call) before the loop, then look items up in memory.
  The same holds for a list in the UI that fetches once per row. Read each fact once per
  flow: pass the loaded value down instead of fetching it again. Every list a function
  reads or returns has a bound: paginate or cap it.
- **One owner per fact.** Each piece of state and each transition has one owner. Children
  get a value and an action, never a synchronized copy.
- **Identify by id, not by a mix of fields.** Refer to a record by its unique id. Don't
  store, pass or match on a combination of its fields to stand for it (name plus email,
  title plus date): fields change, collide, and go stale in every copy. Hold the id and
  read the fields from the owner when you need them. A record with no id gets one where it
  is created. Data from another system is matched by that system's stable id. Exception: a
  snapshot that must keep the values from one moment (the address on a sent invoice) stores
  them on purpose, in a field named as a snapshot.
- **Separate models for different meanings.** A shipping address and an invoice address
  stay separate types even when their fields match today.
- **One owner per decision.** Two copies of the same decision get one owner. Code that only
  looks alike but encodes different policies stays separate.
- **Clean code.** Names say what the thing is: no `data`, `result` or `temp`, no
  abbreviations, the unit in the name (`timeoutMs`), a boolean that reads as a question
  (`isOverdue`). Small functions at one level of abstraction.
  No hidden side effects in getters or `is`/`has` functions. No dead code.
- **No special cases for one caller.** Standardize so every caller reads the same thing.
- **Testable through the public interface.** Accept dependencies instead of creating them;
  return results instead of mutating inputs. Tests call what callers call, check results
  the caller can see, and survive internal refactors.
- **Test each dependency by its kind.** Pure code is tested through its public function,
  without fakes. A database or file system uses a local stand-in. Your own remote service
  gets an in-memory fake behind its interface. A third-party API gets an injected mock.
  Strategy factories get fake functions; the store behind those functions is tested
  against the local stand-in.
- **Every test catches a named break, and no two tests overlap.** Writing, changing or
  deleting a test: read [testing.md](testing.md) first.
- **Never simplify away** validation at trust boundaries, error handling that prevents data
  loss, security checks or accessibility basics.
- **Tests live in test files.** No `demo()` functions or assert-based self-checks in
  source files. Type-level checks that fail to compile are types, not assertions, and are
  fine.

## Files

- **One responsibility per file.** Name the file after what it exports. If you can't name it
  after one thing, it's two files.
- **Extract when a piece has its own rules, dependencies, state lifetime or reason to
  change.** Small focused files beat one big file. I navigate by filename.
- **Not too small.** A small file that only one neighbour uses, and that changes only when
  that neighbour changes, goes back into it. A small file stays separate when it has its own
  callers or its own reason to change, because it will be extended. Index files and one
  strategy per kind always stay separate. A file that only forwards is a hollow wrapper
  (Variants, rule 3).
- **Where a type goes.**

  | Type                                | Goes in                   |
  | ----------------------------------- | ------------------------- |
  | Few fields, one file uses it        | That file                 |
  | Few fields, several files use it    | The domain's `types` file |
  | More than 5 fields, or a core model | Its own file              |
- **Split by domain, not by kind.** `billing/invoicing/` beats a global `helpers/`. A
  `utils`/`helpers` file is fine at 3–4 functions, next to the domain it serves.
- **Shared code lives at the narrowest level all its callers can reach.**

  | Its callers                       | It lives in                            |
  | --------------------------------- | -------------------------------------- |
  | One file                          | That file                              |
  | Several files in one domain       | That domain's folder                   |
  | Several domains in one deployable | The deployable's shared module         |
  | Several deployables               | A package in the shared-library folder |

  It moves up a level when a caller from outside its level exists or is planned by name,
  and back down when those callers leave. A helper or component with nothing
  feature-specific in it goes in its deployable's shared module even with one caller, so the
  next feature finds it. The same rules hold at every level: generic terms only (no market,
  provider, locale or page names), the caller passes a value or a strategy,
  provider-specific details stay in that provider's module, and only what the callers use
  moves, not the neighbours that came along with it. A deployable depends on a package by
  name and never imports another deployable's source by path. An existing cross import is
  debt to move, not a pattern to copy.
- **Under 400 lines.** When a file grows past that, split it. Don't reorganize it into
  sections with comment headers.
- **Index and package files only re-export.** No types, constants, functions, side effects
  or wrappers in them. New folder: write the real files first, then the re-exports. When
  splitting a fat index, leave re-exports behind so importers keep working.
- **Import from the module, not its files.** Code outside a folder imports from that
  folder's index, in one import line, so a reader sees which module it depends on. If the
  folder has no index yet, add one that re-exports what you import. Inside the folder,
  import siblings by file, never through the folder's own index: that makes an import cycle.
  Exception: a flat folder of independent modules, one per table or client (stores,
  repositories), is imported by file. An index over it puts every module it names into each
  bundle that imports from it.

## Readability

- **No boolean blindness.** No boolean parameter that picks behaviour. Use a named union or
  separate named functions. A boolean that states a fact about data (`disabled`, `loading`,
  `selected`, `archived`) is data, not a mode, and is fine.
- **Early returns over ternaries.** A function that picks what to return (a result variant,
  a value or `null`, a fallback) does it with guard clauses that each return. Don't write a
  ternary in its place, even for two plain values. The empty or nothing-to-show case is the
  first guard, not a final `return null` after the real branches.
- **One pass per list.** Several conditions on one list become one named predicate in a
  single `filter`, not a chain of `filter` calls. Conditions in a chain count as one expression.
- **Readable in one pass.** A reader follows a function top to bottom without going back.
  Readable steps beat one line. Use `map`/`filter` over a reduce that builds an object. A loop that only pushes or sets
  becomes `map`/`filter`.
- **At most two conditions in one expression.** A third `&&`/`||` gets a named predicate
  (`isOverdue(invoice)`) or a derived union. Never mix `&&` and `||` without naming the parts.
- **At most two levels of nesting.** Deeper code becomes guard clauses or a named function.
- **A function fits on one screen.** A reader sees the whole body without scrolling: about
  40 lines, not counting the signature, blank lines and closing brackets. Past that, check
  whether it does more than one thing. Split it by responsibility: pull out each named step
  and keep the order in one short function that calls them. Don't cut lines to meet the
  number. A long `switch` that only maps kinds to data, or a component's markup, may run
  longer if it stays at one level.
- **Values are assigned once.** No variable reassigned across branches or loop steps to build
  a result. Compute it in a named function that returns it, or with `map`/`filter`.
- **No `else` after `return` or `throw`.**
- **Keep config at the call site.** Don't move a one-use value (a guard, a limit) into a
  constant far from where it is used. A value that describes a domain thing (whether a
  pipeline sends alerts, a provider's default limit) lives on that thing's definition, not
  as a loose constant next to one caller.
- **Never add lint or type suppressions, or casts.** Restructure the code. If it's a real
  false positive, ask first.
- **No asserts in production code.** No `assert`, no assertion functions or `assertX(...)`
  guards, no `invariant` or `precondition`, whether new or already in the repo. Assertions
  belong in tests. Input that can really be bad gets a guard that returns or throws a typed
  error. What the types, a validator, authorization or the caller already guarantee is not
  checked again: read that layer first. Compile-time exhaustiveness helpers (`assertNever`,
  `assert_never`) are type checks and stay.
- **No error handling for cases that can't happen.** If the types or an earlier guard rule
  a case out, don't check it again. Exhaustiveness checks are not error handling: keep
  them.
- **Errors are specific.** One typed error per failure mode, and each mode is handled by
  its type. No generic "failed". No silent fallback where the data must exist (`?? ""`,
  `catch { return [] }`): throw the typed error.
- **Derive state, don't patch it.** No latches, no reassigned internal values. Reset a form
  or dialog by recreating it, not by setting its values back one by one.

## Variants: decide once, never ask again

Code that handles several kinds of a thing (payment methods, export formats, user roles,
shapes) drifts into the same eight smells.

1. **One decision, then strategies.** Spot: a kind compared to a literal, a file-extension
   check, "which optional field is set" used as the kind, or an early return that picks a
   whole variant before the shared code runs, when the same choice repeats across files. One
   component that picks its markup with early returns is fine. Fix: one function
   derives the kind once. Everything that differs per kind lives on that kind's strategy
   (its controls, its handler, its viewer). Shared code calls the part it is given and never
   asks which kind it is in. A record keyed by kind holds data only (labels, constants). Behaviour per
   kind is chosen by one picker function (see "Strategies").
2. **Modes are named unions, not encodings.** Spot: several booleans that together pick a
   mode (`isPreview, isDraft, canSave`), a direction as `1 | -1`, a free mode string passed
   through layers, or a missing value meaning "the other mode". Fix: one named union value,
   or separate named functions per mode. The function that derives a kind takes no boolean
   parameters. It may read a stored boolean field of the data it classifies.
3. **No hollow wrappers.** Spot: a component whose body is one element plus a fixed prop; a
   function that only forwards its arguments; a context or hook made only to avoid passing
   one prop; `isNotX` that negates `isX`; a curried factory that adds nothing; a no-op
   callback to satisfy a framework; a module that only renames a library call; a parameter
   the function ignores so it fits a generic runner. Fix: inline it, call the library
   directly, or build the shared part once where the variants are composed. An extraction
   must own logic. A named function that holds a branch with early returns owns logic.
   Test: imagine deleting it. If the complexity vanishes, it was a pass-through. If it
   reappears in every caller, it earns its place.
4. **One interface per kind.** Spot: one component or argument type carrying every kind's
   fields; optional fields only one kind sets; callers inventing dummy values to satisfy a
   type. Fix: each kind gets its own type, composed from a small shared part.
5. **Data stays typed, not encoded in strings.** Spot: ids parsed by prefix, types detected
   from rendered text or file names, JSON stored in a field that otherwise holds plain text,
   variants told apart by "does this key exist"; a regex, `startsWith`, `split` or `slice`
   that classifies or takes apart a value we write or define; a key built by joining parts
   (`${warehouseId}:${sku}`). Fix: write the typed field where the value is created and read
   it; a tagged union; or one codec per id family that builds the value and reads it back as
   a typed result (stored text unchanged, with a round-trip property test, decoding old
   stored shapes and writing the new one). A key with parts is a nested map or a record, not
   a joined string. Detection by name happens in that codec only. A codec is one shared
   module per id family, with a round-trip test. A `startsWith`, `split` or regex in
   feature code is never a codec, even if it is wrapped in a named function. If we wrote the
   value, store the typed field next to it and read that instead.

   **No logic on text matching.** Never decide behaviour by matching text: no regex, no
   `includes`, `startsWith` or `===` on free text, no trimmed or case-folded compare, no edit
   distance or fuzzy match. This holds for our values and for anyone else's: user input, a
   provider's free text, a model's prose. Text matching breaks silently when wording,
   spelling, language or format shifts, and no test catches the next variant. Decide from a
   typed field: our own field, a code the source publishes (ISO country, IATA airport, an enum
   in its schema), or a structured field the provider documents. If the source states a fact
   only in free text, we don't have that fact: say so and ask, or have a model extract it
   into a typed field at the boundary, backed by an eval. Don't approximate it with string
   logic. Parsing a documented format with the platform's parser (`URL`, `Date`, JSON, a
   schema library) is not text matching, and neither is a codec reading back an id we wrote
   in our own format.

   **Text is output, not data.** A value that code stores, returns, throws, compares or
   passes between layers is a typed value: a literal union, an id, a number, a timestamp.
   Never a sentence or a label meant for a person. Human text is made in one place, at the
   display edge, from that typed value, in the reader's language.
   - The backend returns or throws a typed code with typed details
     (`{ code: "quoteExpired", expiredAt }`), with any developer message in English. The
     frontend turns the code into translated text.
   - Store the value, not how it reads: `0`, `"shipped"`, a timestamp. Not "None",
     "Shipped" or "03/12/2026 2:05 PM". A record that describes an event (a notification,
     an activity row, an audit entry) holds `{ kind, ids, values }`, never the sentence;
     every reader turns it into text.
   - No fixed language or locale in code: no user-facing copy in logic, stored data or
     backend responses. Numbers are formatted for the viewer, at display.
   - **Dates and times are UTC until display.** Compare instants as UTC against UTC (epoch
     ms to epoch ms), never a local date against a UTC one. The backend stores, compares and computes
     in UTC (epoch ms, or ISO 8601 with `Z`), never in a local or hardcoded zone. Only the
     display converts: to the person's preferred time zone from their settings, or their
     device's local zone when none is set. Text the server sends (email, chat) uses the
     recipient's preferred zone. When a rule depends on a person's day ("due today", a
     daily digest), pass their time zone in explicitly; never assume one.
   - A message an agent sends to a person is written by the agent from typed facts, or
     comes from the translation layer. Not a fixed string in code.
   - Email, push and chat text is presentation too. Domain code emits a typed code and
     facts. A delivery layer (the email renderer, the push formatter) turns them into text
     in the recipient's language and zone at send time. Domain code never builds a
     sentence, and the delivery layer never falls back to one fixed language.
   - Dates, relative days, numbers, lists and plurals are formatted through one shared
     formatter module of the project (made if none exists), built on `Intl` or the
     translation library and passed in where it is used, so a test can fake it. Feature code
     doesn't call `Intl` itself, join pieces, or spell out "today" and "tomorrow".
   Developer-only text is fine as plain strings: logs, internal error messages, test names.

   **URLs are built, not typed out.**
   - A host or base URL lives in one place: config or env for our own deployments, the SDK
     or the adapter for a provider. No literal host in feature code.
   - A link to our own page or endpoint comes from one route builder per target
     (`invoiceUrl(invoiceId)`). The UI, emails and agent messages all call it.
   - Build with the platform: `new URL(path, base)` and `URLSearchParams`, or the SDK's
     client. Never join hosts, paths and query strings with `+` or a template literal.
   - Another service is called through its SDK or one adapter, never raw `fetch` or HTTP in
     the middle of a use case.
   - Never store or authorize by a URL or path. Store the typed target (kind and id) and
     build the URL when it is needed.
6. **One copy, one path.** Spot: a helper re-exported from a second module, a second copy of
   a small utility, the same constant in several files, a second sort order or search that
   must agree with the first, a table translating between two equivalent code sets, blocks
   that differ only in a value, a wrapper or setup step that every method repeats. Fix: one
   owner, imported directly; return the final value instead of mapping it afterwards; one
   mechanism that takes the value; the repeated step applied once at the shared entry.
7. **No API kept alive by tests.** Spot: an export, option or parameter that only a test
   calls. Fix: delete it, or add it with its first real caller.
8. **Ask the object, don't look it up.** Spot: free functions that read one fact or
   behaviour off a thing, such as `priorityOf(ticket)`, `isTrackedOf(parcel)` or
   `valueOf(field)`, especially several for the same thing; a `(thing) => X` callback passed
   down through layers so lower code can look something up. Fix: the thing carries it. A
   fact fixed when the thing is made is a field, set there once. A fact that changes, or
   behaviour that differs per kind, is a method on that kind's object or class, behind one
   interface. **One switch per kind, and it is the picker.** It builds one object that
   holds all of that kind's facts and behaviour; after that, code reads `parcel.isTracked`,
   never `isTrackedOf(parcel)`. A second switch over the same kind, or over a value derived
   from it (a sub-kind, a result kind), is this smell: move that case onto the object.
   When shared code needs each kind to take part in a decision, give the kind a method
   that takes the shared part as an interface (`parcel.claimSlot(window)`), not a field or
   shape the shared code checks. State the decision keeps, such as a counter or a cache,
   lives in its own small class. Stored and sent data stays plain: build the object from
   it once, where it is read. A class fits a kind that holds state or many methods; a
   factory returning an object fits the rest.

Apply these to every line you write. Smells that were already there are flagged, not fixed,
unless removing them is the task (see Scope).

## Branching

All rules for `if`, `switch`, `match` and ternaries are here. Decide by what the branch does:

| The branch | Write |
| --- | --- |
| Rejects bad or empty input | Flat guard clauses at the top, each returning or throwing. Several are fine. For untrusted input, parse it at the boundary into a typed value, then trust the type |
| Maps a kind to data (a label, a constant, a validator, an error code) | One exhaustive `switch`/`match` inside the one function that owns that mapping, or a typed record of values |
| Handles a result union (`ok`, `notFound`, `conflict`) | One exhaustive `switch`/`match` at the caller. A case may return a value or throw: that is reading a result, not picking behaviour |
| Picks behaviour by kind, and any case calls a service, does IO or holds rules | A **strategy chosen by one picker function**, even with two kinds in one place |
| Picks behaviour by one kind inside another (access kind × resource kind) | Methods on the strategy, one per kind of the other dimension |
| Combines several flags to pick a path | Derive one **named union** once, then the rows above |
| Maps a number to a band with an if-ladder | An ordered list of `{ below, label }` thresholds and one `find`. It is data, not a lookup of functions |
| Checks ownership or permission in a service | **Scope the read** by owner, or use the authorization wrapper on the endpoint |
| Guards a side effect whose intent holds either way | Do it **unconditionally**, in the right order (record the user's choice, then act) |
| Checks status flags in many places | **One state value plus one transition function** that owns the legal moves |
| Repeats null checks down a call chain | **Return a typed result union once**; callers use the result-union row |
| Runs a long sequence of steps | A **pipeline** of named functions called in order |
| Switches markup by mode | **Separate variant components**, or early returns at the top of the component |
| Does one of two actions on a yes/no fact about one thing (archived or not), in one place | A plain `if`/`else` is fine. When a second place decides the same fact, derive a union and use a strategy. If the two branches call different services or hold different rules, it is a kind, even when stored as a boolean: use the strategy row |
| Picks between two values or results | A named function with **early returns** (see Readability) |

The line between a fine `switch` and a strategy: a `switch` whose cases only return data or
throw is fine. So is a picker: a `switch` whose cases only build a strategy, or only hand the
narrowed value to a strategy's method. A `switch` whose cases call services, read the
database or hold business rules is a strategy written inline. In new code, write the
strategy. In existing code, flag it (see Scope).

If a reviewer asks "what is this random if?", the answer is one of the rows above.

### Strategies

A strategy has three parts:

1. **One interface** for what every kind does (`Quoter` with `quote(shipment)`).
2. **One factory per kind, one file each**, taking only the functions it calls, never a whole
   service or the database. Tests build it with fakes. Small per-request builders of a
   second dimension may share one file.
3. **One picker function**, the only place that maps every kind to its behaviour. It is one
   exhaustive `switch` over the kind whose cases only build that kind's strategy from the
   real services, or only hand the narrowed value to a strategy's method. It may build
   shared dependencies before the `switch`. A missing kind fails the type check. Inside each case the value is already
   narrowed to its kind, so a strategy can take its own kind's fields.

Call the picker at the entry point (the endpoint, handler or job). The use case takes the
strategy as a parameter, so its tests pass fakes, and code below it never asks which kind
it is. The picker gets real clients from where the project already creates its services and
creates nothing costly itself.

Pick the form that fits:

- **Picker returning one behaviour** (the default): `quoterFor(shipment).quote()`.
- **Picker returning an object with several behaviours**, when a kind has more than one
  behaviour used in many places: `const delivery = deliveryFor(shipment)`, then
  `delivery.quote()` and `delivery.track()`.
- **No picker**, when the caller already knows the kind because it comes from which button
  or endpoint was used, not from stored data: each caller calls its own operation.

When the kinds need different input, they are variants first (rule 4), and each case of the
picker passes the narrowed variant to its kind's factory. Don't force unlike data through
one signature.

A kind with nothing to inject gets a plain object that meets the interface, returned by its
picker case. A factory that would only forward to one service method is a hollow wrapper:
the picker case returns an object whose method makes that one call, with no rule around it.
Building that object doesn't call the service, so the case still only builds.

**Not a lookup table.** A record of functions looked up with a runtime kind value
(`handlers[kind](...)`) is banned. A strategy object with one method per kind of a second
dimension (`access.folder(reads)`) is not a lookup: the picker for that dimension calls it. A record of built strategies looked up by kind is
replaced by the picker: the `switch` reads top to bottom, narrows each kind and needs no
mapped types.

Use a strategy even with two kinds. The next kind then costs one file and one picker case,
and the shape shows the next reader where it goes. Skip it only for a single kind and for
pure data mapping.

## Scope

- **Read the whole flow first.** Trace every file the change touches before choosing a
  shape. A small change in the wrong place is a second bug.
- **Reuse before writing.** Before a new function, type, component, hook, constant, field,
  query or file, search for one that does the same job.
  1. Describe the new one in one sentence of generic words, with no feature or page names.
  2. Search the shared module, the sibling files in the domain, and the same verb and noun in
     other domains. Search by what it does, not by the name you would give it.
  3. Search the dependencies already installed. A vendor SDK or library we already import is
     the first place for any feature of its vendor (retries, pagination, streaming,
     signature checks, token handling). Grep its installed typings and docs
     (`node_modules/<pkg>/**/*.d.ts`, the package's site-packages folder, its README) for the
     capability's verbs and nouns before you write it by hand.
  4. Then check the standard library and the platform (an index, a validator, a builder).

  Same sentence means same thing: call it, or widen it. A second query for another lookup
  key becomes one query with a typed selector. A normalized or derived copy of a field
  becomes normalizing on write. A near-miss is extended, not copied beside. New code goes in
  the file where that domain's code already lives, not in a new file with a sibling name. A
  value another file already derives is read from there. No new dependency for what a few
  lines do. In the summary, state what you searched and found, or "none".
- **Check for an SDK before building a whole capability.** When the change would build
  something a vendor or library usually ships, such as a service integration or an agent
  loop, look for a maintained SDK first. Judge it from its current docs, not from memory,
  and by what it does, not the lines it saves. Prefer it when it covers the need and is
  healthy: active maintainers, recent releases and no open high or critical
  vulnerabilities. When you build instead, say why in one line in the PR body.
- **Build it shared when reuse is real or planned.** When a second caller exists, or one is
  planned by name (a sibling page, the next market, a feature on the plan), build the shared
  component or mechanism at the level from "Files". Look in the shared module first, and extend an existing component with a
  variant before writing a new one. Speculative generality is flexibility for uses nobody
  expects.
- **New storage, permission or query: look first, then weigh.** Before adding a table,
  field, schema key, permission, endpoint or query, search for one that already holds or
  controls the same data. Then weigh:
  - **Same kind of thing? Compare by role, not by name.** Describe the new one in one
    sentence of generic words, with no feature, provider or page names. Do the same for each
    existing one nearby. If the sentences match, it is the same thing under another name:
    reuse it, or generalize it with a `kind`. Example: `receiptPdfId`, `quotePdfId` and a
    new `invoicePdfId` on an order all read "a document generated for this order". That is
    one `documents` link with a `kind`, not one field per document. Spot: two or more
    fields of the same type pointing the same way, or names that differ only by feature.
  - **Same owner?** Same writer, same lifetime and deletion cascade, same access rule. If
    all match, it belongs in the existing one.
  - **Who reads it?** Would existing readers break, or do they already ignore the new rows
    or field? Check at runtime, not by the type alone.
  - **Cost now vs. cost forever.** Widening changes the existing readers once. A parallel
    copy means two places that must agree on cleanup, migrations and access from then on.
  - **One place to look.** The next person looking for this data finds it where they'd
    expect.
  - **Fit.** If widening turns the existing one into a grab-bag of fields only one caller
    uses, use a `kind` field, or a new table is right.
  - **Real blocker or friction?** A required field becoming optional, or a contract-check
    warning, is a migration to do, not a reason for a parallel table.
  - **Queries.** An existing query that returns this with a filter or a parameter beats a
    new one.

  Widening an existing table or query to serve the change is part of the change, not an
  unasked refactor. State the choice in one line: what you checked, what you picked, and
  why.
- **Correct over clever.** Two standard options of the same size: take the one that is
  correct on edge cases.
- **Flag existing smells, don't refactor them unasked.** When the task touches code that
  breaks these rules (an inline `switch` that should be a strategy, a boolean mode, a
  lookup table), make the change in the existing shape. Then suggest the refactor in one
  line: what it is, which files it touches, and why. Do the refactor only when I say so.
  Example: "Added `xlsx` as a case in `exportDocument.ts`. Suggest: turn this `switch` into
  exporter strategies (3 new files plus an `exporterFor` picker), so the next format is one
  file."
- **The existing shape covers code you edit, not code you add.** A new helper, flag or lookup
  that breaks a rule is your smell, even next to ten old ones like it.
- **When the task is to remove a smell, every case of it in the task's area is in scope.**
  "It was already there" is no reason to leave one. Search for all of them before you start,
  search again when you finish, and fix what is left.
- **A review finding is fixed or brought to me, never skipped on your own judgement.** "It
  only moves code around" is no reason to skip one: putting behaviour on its owner is the
  point. If you think a finding is wrong, keep it open and give me the finding, its file and
  line, and your reason. I decide.
- **List what you left, one by one.** Each rule break or finding still open gets its file,
  line, name and reason in the report. Never "left a few checks" or "some helpers remain".
- **Don't move, re-indent or rename code just to tidy it.** Moving code so a new caller can
  reuse it is part of the change, not churn: extract the piece into its own file, move it as it
  is, and update every importer to the new path. Leave no re-export behind, except in an
  index file. A second copy is the smell, not
  the move.
- **Clean up only your own leftovers.** Remove imports, variables and functions your change
  made unused. Dead code that was already there is flagged, not deleted.
- **Don't change behaviour beyond the ask.** Flag anything behaviour-adjacent.
- **A bug fix's sibling callers are in scope.** Fixing the shared function changes them too;
  see [bug-fixes.md](bug-fixes.md).
- **Existing tiny or oversized files are flagged, not merged or split**, unless the task
  is about them.
- **In new code, the right shape beats the shortest diff.**
- **No speculative work.** No migrations, backfills, retroactive fixes or new limits unless
  the ask needs them. Say why in one line and wait.
- **Commit only what you touched for this task.** Stage by path. Never stage settings,
  MCP config, skills, docs or dependency files you didn't change.

## Prompts and agents

- **Fix the reasoning, not the case.** When you change a prompt or an agent's instructions
  to fix a failure, state the general rule the model missed. Never quote the failing
  example, its values or its documents in the prompt unless I ask for it. A prompt that
  lists the exact cases to avoid passes those cases and fails the next one, because the
  model matches examples instead of reasoning.
- **Check on cases the prompt doesn't name.** Run the fix on inputs other than the one that
  failed, such as the eval set, before calling it done.

## Comments: minimum

- **Default to zero.** Name the thing well instead. A good name beats any comment.
- A comment earns its place only by encoding a **why** that cannot be read off the code:
  a non-obvious ordering constraint, a workaround for someone else's bug, a magic number's
  source.
- **One line. Never a block.** No paragraphs, no banners, no section dividers.
- Never narrate what the next line does.
- Never explain history ("this used to iterate per document…"). That's the commit message.
- No TODOs and no notes about known limits or later upgrades unless I asked. A known limit
  goes in the PR body.
- Tests: the test name carries the intent. No comment.
- Don't comment out code. Delete it.
- Never use the words "seam" or "deep module" in names, comments or docs. Say "the
  interface" or "where the payment provider is plugged in".

## Docstrings: one line, no reasoning

- At most **one line**, and only on things whose purpose isn't obvious from the signature.
- States **what it is**, nothing else. No parameter or return sections: the types say it.
- **No intermediate decisions.** Don't record what you considered, rejected or traded off.
  That's PR-body material.
- Bad: "Loads the stock levels. We tried caching per warehouse but a fresh read is safer
  since orders change them all day."
- Good: "Current stock levels for a warehouse."
- Better: nothing, if the function is called `loadWarehouseStock`.

## Checks

Run the project's formatter, linter and focused tests on the files you touched, as the
project's own instructions name them. Report what ran and what it said. If something fails,
fix it before replying.

## Self-check before finishing

Reread your diff and delete:

- every comment that restates the code
- every docstring longer than one line, and every clause explaining a decision
- every boolean parameter, ternary, suppression and cast you added
- every `xOf(thing)` helper you added: move it onto the object
- every line that isn't part of the task: moves or renames made only to tidy, unrelated files
- any file that became a grab-bag (split it) or shrank to a fragment (merge it back)
- any logic that crept into an index or package file
- every variant smell from "Variants", and every branch that matches no row in "Branching"
- every hollow wrapper: a file, component or hook that only forwards or renames a call
- every id or key built by joining strings or adding a prefix
- every assert or assertion function in production code, and every check an outer layer
  already makes
- every rule, price, permission check or flag computed in a component or template, and every
  event record that stores a sentence
- every human-readable string that is stored, returned, thrown or compared outside the
  display layer
- every hardcoded language or locale, and every date stored or computed outside UTC
- every URL, host or path typed out or joined by hand, and every raw HTTP call outside an
  adapter
- every function a reader can't follow top to bottom in one pass
- every function past one screen (about 40 lines): check whether it does more than one
  thing, and split it only if it does
- every file in a folder whose domain it doesn't belong to
- every special case for one caller or one kind, where a shared rule would cover it
- every record identified by a mix of its fields instead of its id
- every new function, type, component, field, permission, query or file with no search for an existing one behind it, and every capability built by hand that an installed dependency ships
- every hand-built capability that a maintained SDK might cover, with no SDK check behind it
- every expression with more than two conditions, nesting deeper than two levels, and
  variable reassigned to build a result
- every query or request inside a loop
- every list filtered or mapped more than once where one pass with a named predicate would do
- every test that names no break, repeats another test's case, or asserts on a mock
