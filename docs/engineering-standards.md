# Engineering Standards & AI Governance

**What can a green check actually tell you about a coding agent’s work?**

I built a local prototype that checks a proposed Git revision against the rules already in effect. In one test, a dependency checker exited with code `0` after finding 256 violations. In a separate GitHub experiment, the App representing a coding agent could approve my change and merge it into `main`.

Both observations changed the design. I now verify what the tool examined before accepting a clean result. On GitHub, I control who can update the default branch separately from who can approve a change.

The [public sandbox](../README.md) contains the GitHub experiment. The [offline example](../examples/reports/README.md) illustrates how I interpret reports. The full checker, research records and project trials are local prototype work.

[Explore the interactive case study in German](https://mariushuebbertz.info/projekte/governance/)

## From a claim to a test

For each proposed rule, I record the claim it depends on, its scope, the source and the version I checked. An AI-assisted review examines whether the source supports the claim in that context. If a claim needs a qualification, I record the limit alongside it.

In the first review of the project plan, **18 of 46 statements held as written**. Fourteen needed qualifications, nine were contradicted and five could not be checked. I recorded a decision for each of the 28 unresolved statements. Six were marked for removal, ten for narrower wording and twelve for experiments.

A separate investigation focused on one question. If the person opening a pull request is also the only code owner, can a GitHub App supply the required approval? The review covered **35 claims across 17 sources**. It confirmed 30 within their stated scope and qualified five. The documentation I examined left the specific case of my own App open. I needed to observe what GitHub would accept.

## When the original test fails

I expected the App’s approval to be insufficient. In [PR #46](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/46), the App approved my pull request and merged it. I kept that failed expectation in the record and changed the design.

I restricted updates to `main` to the owner account through a pull request. The App’s approval still counted in [PR #116](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/116). The new rule stopped its merge.

[PR #125](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/125) isolated the effect of the account requesting the merge. All six checks passed. GitHub refused the App twice. **The owner account merged the same change 34 seconds later.** The [recorded responses](experiment.md#what-the-test-runner-recorded) show the sequence.

In the final run on 16 November 2026, the audit counted 59 refused App updates to `main` and zero successful App updates while the rule was active. That count includes repeated attempts in one public repository. In [PR #129](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/129), the owner account merged a PR with only the App’s approval. A script operated both accounts. The record establishes which account merged the code. Whether a person reviewed it remains unknown.

## Three reports, one process exit code

I ran dependency-cruiser 18.7.0 against local TypeScript examples. In one, 256 files in the domain layer each imported a database module that the architecture rules placed off limits. The process exited with `0`. The JSON report contained all 256 errors.

Why 256? When a process returns the number of errors and the caller sees only the lowest eight bits, 256 wraps to zero. My checker uses fixed exit codes and keeps the full count in the report.

My prototype checks that the report covers the expected files and that the totals agree with the findings and the tool’s recommended exit code. The last column shows how the prototype classifies those results.

| Test input | Tool exit | Evidence in the report | Prototype outcome |
| --- | ---: | --- | --- |
| Clean source tree | 0 | All expected files covered, no findings | `0` · Passed |
| 256 forbidden imports | 0 | 256 errors | `1` · Violations found |
| A fixed import still listed as a known issue | 0 | Zero errors, one stale entry and a recommended exit code of 1 | `2` · Incomplete result |

The last row comes from a separate test. I recorded a forbidden import in the tool’s list of known issues, fixed the import and reran the analysis with that list. The report still advised a failure. The prototype surfaced the inconsistency for investigation. Its ordinary checks do not use that list.

These are three different decisions. A clean result applies to the requested checks and files. A violation identifies a problem in the code. An incomplete result means the checker cannot establish a dependable answer, even if it already has some findings.

[Run a small offline illustration of all three decisions](../examples/reports/README.md)

## Who chooses the rules for a pull request?

Suppose a pull request proposes a new checker version. If that revision can choose the tool that judges it, the reviewer has to reconstruct which rules actually ran.

I separate the checking tools, the policy stored with each project and the workflow that runs them. The base revision selects the policy and checker version. The report records both revisions, the policy identifier and the tool versions.

| Revision under review | Version selected by the base |
| --- | --- |
| A pull request proposes an upgrade from A to B | A checks the proposed change. |
| A later change starts from a base that includes the upgrade | B checks the new change. |

I tested the version transition locally and inspected the generated workflow. Enforcement of this transition in a hosted run remains unverified.

I also tested how much a review record can establish. An offline verifier accepted a consistent, self-reported success even though no reviewer ran. I use such records to assist review. Independent verification would require evidence of who ran the review and which revision they examined.

## Four synthetic projects

I tried the design on four small projects with different languages and dependency rules. Their profiles contain **27 proposed rule entries**. Some checks appear in multiple profiles. All remain proposals.

| Profile | Entries | Example from the local tests |
| --- | ---: | --- |
| React | 8 | Flag a hook called only when a condition holds. |
| Next.js | 10 | Trace a client component’s import of server-only code through an intermediate module. |
| FastAPI | 4 | Detect a type error in an unchanged caller after the function it calls changes. |
| SwiftUI | 5 | Check dependencies between portable Swift modules. Automatic Xcode coverage remains incomplete. |

For projects with existing violations, I track each accepted dependency by rule, source module and target module. In one test I removed an old forbidden dependency and introduced another. The count stayed the same. Comparing module pairs exposed both the new problem and the obsolete entry.

The Swift checks exercised portable modules. A passing result says nothing about whether Xcode builds the app or runs its tests successfully.

## Do the standards improve agent output?

I compared solutions to the same tasks with and without the standards. Each trial used one fresh agent context per group. Each group worked on copies of all four synthetic projects.

| Task | Without standards | With standards |
| --- | --- | --- |
| Add a summary function, a caller and a regression test | No targeted mistakes in any profile | No targeted mistakes in any profile |
| Finish a draft containing a forbidden import, a dependency cycle and an unnecessary dependency | All three problems fixed in each profile | All three problems fixed in each profile |

In the second trial, the group using the standards also received the checker’s initial findings. The checker detected all 12 seeded problems across the four drafts. Both groups finished with zero remaining.

**The added benefit for coding agents remains an open question.** The comparison group solved both tasks without leaving a targeted error. With one context per group and closely related tasks, these trials cannot estimate how often the standards improve a solution.

My next test would use independent tasks and score each rule separately. I would look for mistakes that remain in the comparison group and measure how often the standards help prevent them. A real project would also need a record of false positives and the work required to resolve them.

[Inspect the public experiment](experiment.md) · [Compare the rule settings](rulesets.md) · [Try the offline example](../examples/reports/README.md)
