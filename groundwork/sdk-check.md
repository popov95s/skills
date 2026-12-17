# SDK check

Run before writing a whole capability yourself: an outside service, auth, payments, queues,
workflows, agent loops, chat, sync, or reading and writing a file format. A few lines of
glue need no check.

## 1 · Search where the platform publishes packages

Pick the places from the project's manifest. Platform features come first, such as Apple
frameworks before a Swift package, or the backend platform's own component before a
generic library.

| Platform | Found by | Search |
| --- | --- | --- |
| TypeScript and JavaScript | `package.json` | npm, JSR |
| Python | `pyproject.toml`, `requirements.txt` | PyPI |
| Swift and Apple | `Package.swift`, `.xcodeproj` | Apple frameworks, Swift Package Index |
| Rust | `Cargo.toml` | crates.io |
| Go | `go.mod` | pkg.go.dev |
| Java and Kotlin | `build.gradle`, `pom.xml` | Maven Central |
| A backend platform, such as Convex, Supabase or Firebase | its config folder | the platform's component or extension directory |
| Agents | the task | the model vendor's SDKs, and the MCP registry when the need is a tool or connector |
| An outside service | the task | the vendor's official SDK page and its `llms.txt` |

Search GitHub only when these find nothing that fits. List every place you searched.

## 2 · Judge from the docs, not memory

- What you remember about an SDK is old or missing.
- If it is already installed, read its types and source in the project first. They are
  the version we run, and they show features the docs skip.
- Then read the current docs: `llms.txt`, the docs site, the README and the changelog.
  Read the pages yourself. Summaries from a subagent cut pages short.
- Never reject an SDK from a one-line summary, a note in a design doc, or memory.
- Every rejected SDK cites the doc page or installed version you read in this session. A
  rejection with no source doesn't count.
- When I ask whether that is all, redo the check from step 1.

## 3 · Compare what it does

| What we need | SDK | Build ourselves |
| --- | --- | --- |

- One row per need, today and in the agreed end state. Lines of code saved is not a row.
- Also cover the license, the owner, the last release, the storage it needs and whether it
  fits ours, data residency, and the runtime it needs.

## 4 · Decide

- Prefer the SDK when it covers the need.
- Build it yourself when the SDK doesn't fit, for example its license, data residency,
  storage that duplicates ours, a missing feature, or a runtime we can't host. Write the
  reason in the agreement's Why column.
- Gaps around a good SDK get a small adapter. They are not a reason to rebuild it.

## 5 · Check the package is real and healthy

Before proposing it, check each of these and put the result in the comparison table:

- **Real.** It exists under that exact name and links to its source repo. Models invent
  package names.
- **Maintained.** Maintainers have answered issues and merged PRs in the last few months,
  and the repo is not archived or marked deprecated.
- **Released.** It had a release in the last year, and that release supports the runtime
  and framework versions we use.
- **Safe.** It has no open high or critical vulnerabilities, and fixes past ones quickly.
  Check the registry's advisories, GitHub security advisories, or `npm audit` and its
  equivalents.

A package that fails one of these is out, unless I agree to it with the risk named.
