# Who can merge a coding agent’s changes?

In this public sandbox, [PR #46](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/46) exposed a gap in the review process. A GitHub App approved a change proposed by the repository owner and then merged it into `main` on its own.

The fix was to **control who can update `main` separately from who can approve a pull request**. When the test ran again, GitHub accepted the App’s approval and blocked its merge.

For the final run on 16 November 2026, the audit recorded **59 rejected attempts** by the App to update `main`. No App update succeeded while the new rule was active.

## Follow the experiment

A test harness ran scripted actions as two identities in a [small TypeScript project](src). The GitHub App represented a coding agent. The owner account represented the maintainer. The test pull requests deliberately challenged the repository’s protections.

| Pull request | Test | Outcome |
| --- | --- | --- |
| [#46](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/46) | The App approved an owner-authored PR. | The App merged it. |
| [#116](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/116) | Same scenario with the new branch rule. | The approval counted. GitHub rejected the App’s merge. |
| [#125](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/125) | The App opened a PR. The owner approved it and all checks passed. | GitHub blocked the App’s merge. The owner account merged successfully. |
| [#129](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/129) | Only the App approved an owner-authored PR. | The owner account could still merge. The audit flagged it. |

The PRs show reviews and outcomes. The rejected API calls and the count above come from separate test logs and an audit. Some failed attempts leave no trace in the PR timeline.

## How the three GitHub rulesets worked

1. **Review.** Require a [code owner](.github/CODEOWNERS) review and dismiss stale approvals. The owner could bypass review through a PR and had to log each use.
2. **Checks.** Require all five [GitHub Actions jobs](.github/workflows/checks.yml) and their aggregate `gate`, even for the owner.
3. **Merge.** Allow only the owner account to update `main` through a pull request. Block direct pushes from both identities.

Why require the aggregate check too? In [PR #111](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/111), a required job was deliberately skipped. GitHub blocked the merge because the [`gate` job](.github/workflows/checks.yml#L67-L87) explicitly checked that every expected job reported `success`. GitHub’s rejection named only `gate`.

## What the result means

The experiment verified which account could merge. The harness also ran the owner’s actions, so the merge record alone cannot prove that a person reviewed the code. Keeping the owner’s credentials separate from the agent is essential.

The code and checks are synthetic test cases. The findings cover one repository and one GitHub App permission set. Private repositories and other credentials were outside the scope of this run.
