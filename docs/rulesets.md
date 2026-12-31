# Which permission does each ruleset control?

Three rulesets apply to the default branch. The JSON files below are **reference snapshots** of the public sandbox on 31 December 2026. They describe the configuration I found on that date. They do not reconstruct every earlier state of the experiment.

| Decision | Setting | Who has an exception? | Inspect |
| --- | --- | --- | --- |
| Who can approve? | One approval, code owner review required, dismiss stale approvals | Owner through a pull request | [approval.json](../rulesets/approval.json) · [GitHub](https://github.com/MariusH-Dev/standards-governance-sandbox/rules/26275633) |
| What must run? | Five individual checks and the aggregate `gate`, strict mode, no force pushes or deletion | Nobody | [checks.json](../rulesets/checks.json) · [GitHub](https://github.com/MariusH-Dev/standards-governance-sandbox/rules/26275635) |
| Who can update the branch? | Restrict updates | Owner through a pull request | [merge-actor.json](../rulesets/merge-actor.json) · [GitHub](https://github.com/MariusH-Dev/standards-governance-sandbox/rules/27382873) |

The snapshots preserve the branch selectors and rule parameters. The `exceptions` field uses a role name in place of an account identifier. These are for reading and comparison only. Configure the intended account in your own test repository. Cloning the files does not change any GitHub settings.

## Why split the rules?

A review exception applies only to the approval ruleset. It leaves the required checks in force. The separate update rule limited which account could actually change `main` through a pull request. The [code owner file](../.github/CODEOWNERS) covers every path.

GitHub can [accept a conditionally skipped job](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions) even when required. In [#111](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/111/files), the TypeScript job was skipped. The [final job](../.github/workflows/checks.yml#L67-L87) required an explicit success from each expected job, so the aggregate failed.

## Compare a fresh setup

Use the [test procedure](experiment.md) with a disposable sandbox. Compare effective branch targets, enforcement, required check names, the expected GitHub Actions source and the exceptions separately. The [GitHub API](https://docs.github.com/en/rest/repos/rules#get-a-repository-ruleset) can omit exception details for readers. An omitted list leaves that part unverified.

[Selected observations](../evidence/test-results.json) · [What the count covers](../evidence/audit-summary.md) · [Project overview](engineering-standards.md)
