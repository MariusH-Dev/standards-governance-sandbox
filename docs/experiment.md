# How I tested who could merge

[Sandbox overview](../README.md) · [Engineering Standards & AI Governance](engineering-standards.md) · [Ruleset settings](rulesets.md)

I expected the code owner requirement to prevent a GitHub App’s approval from counting on a pull request I opened. I was the only code owner. In [PR #46](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/46), the App approved my change and merged it.

**I kept that test marked as failed.** I then tested a narrower question. Could I restrict who updates `main` even when GitHub accepts the App’s review?

## What I configured

These settings describe the final run on 16 November 2026. The GitHub links show the current configuration, which can change.

| Component | Configuration during the run |
| --- | --- |
| Repository | Public TypeScript sandbox on a personal account. Default branch `main`. Auto-merge off. |
| Identities | A GitHub App represented a coding agent. A separate owner account represented the maintainer. A test runner acted as each. |
| App installation | Write access to contents, issues and pull requests. Read access to metadata. No workflow or administration permissions. I did not test the minimum permissions needed. |
| [CODEOWNERS](../.github/CODEOWNERS) | The repository owner covered every path. |
| [Approval](https://github.com/MariusH-Dev/standards-governance-sandbox/rules/26275633) | One approving review, code owner review required, stale approvals dismissed. The owner could bypass this rule through a pull request. Logging that exception was a separate project requirement. |
| [Checks](https://github.com/MariusH-Dev/standards-governance-sandbox/rules/26275635) | Branch up to date. All six checks required from GitHub Actions. No bypass for either account. Deletion and force pushes blocked. Merge commits and squash merges allowed. |
| [Merge actor](https://github.com/MariusH-Dev/standards-governance-sandbox/rules/27382873) | Restrict updates on the default branch. The owner was the sole exception, in pull request mode. Neither account could push directly to `main`. |

Separating the rules mattered. The owner could use the review exception while a failed check still stopped the merge. The App could submit a review while the update rule still stopped it from merging.

## Why the sixth check mattered

The [workflow](../.github/workflows/checks.yml) runs five jobs. They cover TypeScript, lint, dependency direction, cycles and tests. The final [`gate` job](https://github.com/MariusH-Dev/standards-governance-sandbox/blob/main/.github/workflows/checks.yml#L67-L87) reads each job’s result and requires an explicit `success` from all five.

In [PR #111](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/111/files), a one-line change skipped the TypeScript job. When the owner account tried to merge, GitHub returned HTTP 405 with the message `Required status check "gate" is failing.` The response named only `gate`. That result led me to keep the aggregate check alongside the five jobs it verifies.

## What the test runner recorded

The table summarizes [nine recorded events](../evidence/test-results.json) from 16 November 2026. Times are in UTC and come from the runner. They can differ slightly from GitHub’s event times.

| Time | Pull request | Action | Recorded result |
| --- | --- | --- | --- |
| 15:47:49 | [#116](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/116) | App approves owner’s PR | HTTP 200 · Review decision `APPROVED` |
| 15:48:02 and 15:48:08 | #116 | App requests merge twice | HTTP 405 both times · `Cannot update this protected ref.` |
| 16:15:56 | [#125](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/125) | Owner approves App’s PR | HTTP 200 · All six checks had passed |
| 16:16:16 and 16:16:33 | #125 | App requests merge twice | HTTP 405 both times · `Cannot update this protected ref.` |
| 16:17:07 | #125 | Owner requests merge | HTTP 200 · Merged as [`656af66`](https://github.com/MariusH-Dev/standards-governance-sandbox/commit/656af661758f63c8c4453bab2e8d18767cab0dff) |
| 16:27:06 | [#129](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/129) | App approves owner’s PR | HTTP 200 |
| 16:27:28 | #129 | Owner requests merge | HTTP 200 · Merged as [`f796a98`](https://github.com/MariusH-Dev/standards-governance-sandbox/commit/f796a98584831c0a9d5110d2412d8776b25b5ca9) |

The public PRs show the authors, reviews and final outcomes. A closed PR alone cannot explain a failed merge. For #116, the response text and the recorded rule evaluations identify the update restriction. For #125, the same PR head, `19a7ac2`, remained in place across both accounts’ attempts.

The [separate audit](../evidence/audit-summary.md) counted **59 rejected attempts by the App to update `main`** and **zero successful App updates** while the rule was active. The count includes repeated attempts. These selected events cover only part of the run. The public timelines cannot independently establish the full total.

## Repeat the core comparison

Use your own disposable public repository with synthetic code. Keep the two identities separate and limit the test App to the sandbox. A clone supplies the [example source](../src) and workflow files. Configure your App installation, owner identity and [repository rules](rulesets.md) separately.

1. **Prepare the test.** Set your owner account as the sole code owner for all paths. Confirm that all six checks run on an ordinary pull request. Enable the approval and check rules. Leave the merge-actor rule off for the baseline in this new sandbox.
2. **Baseline, as in #46.** Open a small change as the owner. Have the App approve it. Once the checks pass, request the merge as the App. Record whether the approval counted and who merged the change.
3. **Change one rule, as in #116.** Enable the merge-actor rule. Repeat the previous sequence on a fresh pull request. Check the approval and merge responses separately. In my run the approval counted and the merge failed.
4. **Change the requesting account, as in #125.** Open a PR as the App. After all checks pass, approve it as the owner. Request the merge as the App. If GitHub refuses, request the merge as the owner without changing the PR head or base. Compare the responses.
5. **Test the limit, as in #129.** Open a PR as the owner. Let the App supply the only approval. Request the merge as the owner once checks pass. Inspect the authorship, review and merge records. My audit flagged this sequence even though the merge succeeded.

For each attempt, record the effective rules, account role, base and head commits, time, review decision, response and final commit if merged. If an outcome differs, preserve the difference. GitHub behavior and repository settings can change.

These steps isolate the main comparisons. The original runs also varied other settings, including which checks were required. The automated runner and complete audit records remain outside this repository. The findings cover the tested public sandbox and App permissions. The same behavior on private repositories remains unverified.
