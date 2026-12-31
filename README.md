# Who can merge a coding agent’s changes?

In this public TypeScript sandbox, a GitHub App approved a change I proposed and merged it into `main`. I added a separate rule for updates to `main`. When I repeated the test, GitHub accepted the App’s approval and refused its merge.

**[Engineering Standards & AI Governance](docs/engineering-standards.md)** tells the wider story, from a dependency checker that returned zero with 256 violations to two trials testing whether standards helped coding agents.

[Interactive walkthrough in German](https://mariushuebbertz.info/projekte/governance/) · [Repeat the core cases](docs/experiment.md#repeat-the-core-comparison) · [Run the offline report example](examples/reports/README.md)

## One pull request, two outcomes

The App opened [PR #125](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/125). The owner account approved it. All six required checks passed. The code stayed the same throughout these three requests.

| 16 November 2026, UTC | Account requesting the merge | Response recorded by the test runner |
| --- | --- | --- |
| 16:16:16 | GitHub App | HTTP 405 · Update refused |
| 16:16:33 | GitHub App | HTTP 405 · Update refused |
| 16:17:07 | Repository owner | HTTP 200 · Merged as [`656af66`](https://github.com/MariusH-Dev/standards-governance-sandbox/commit/656af661758f63c8c4453bab2e8d18767cab0dff) |

The owner account merged the change **34 seconds after the App’s second refusal**. The public timeline shows the approval and merge. The [test records](docs/experiment.md#what-the-test-runner-recorded) supply the two refusals.

## Follow the experiment

| Pull request | Question | Observation |
| --- | --- | --- |
| [#46](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/46) | Would the review requirement stop the App? | The owner opened the PR. The App approved and merged it. |
| [#116](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/116) | What changed with the update rule? | The App’s approval counted. GitHub blocked its merge. |
| [#125](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/125) | Would the owner’s approval let the App merge? | Only the owner account could merge the approved change. |
| [#129](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/129) | Did an owner merge prove a person reviewed the code? | A script opened and merged the PR as the owner. The App supplied the only approval. |

## How the three GitHub rulesets worked

- **Review.** Require a [code owner](.github/CODEOWNERS) review and dismiss stale approvals. The owner had a pull request exception and recorded its use separately.
- **Checks.** Require five [workflow jobs](.github/workflows/checks.yml) and the final `gate` check for both accounts. In [PR #111](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/111/files), `gate` caught a skipped TypeScript job.
- **Merge.** Allow only the owner account to update `main` through a pull request. Block direct pushes from both accounts.

[Inspect the ruleset settings](docs/rulesets.md)

## What the result means

In the final run on 16 November 2026, the [audit](evidence/audit-summary.md) counted **59 refused App updates to `main` and zero successful App updates** while the merge rule was active. A single pull request could generate several attempts.

This result covers one public repository and one set of App permissions. A test runner operated both accounts. The record identifies the account that merged the code. It cannot establish that a person read it.
