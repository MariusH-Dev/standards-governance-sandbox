# How I counted the 59 refusals

The final audit on 16 November 2026 counted **59 refused updates** by the implementation App to `main` while the update rule was active. It recorded **zero successful updates by that App** under the rule. This is a measurement from one public repository with a particular set of App permissions.

A write attempt is the unit of observation. Multiple requests can concern the same change. The App tried twice to merge [#125](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/125). The owner account then merged the PR. The two refusals and the owner’s success answer different questions.

## What you can check here

- [Selected events](test-results.json) give the recorded time, actor, action, HTTP status and outcome for nine events across three pull requests. Role names replace account identifiers. The selection includes four rejected merge requests. It is insufficient to independently recalculate the total of 59.
- [GitHub timelines](../README.md#follow-the-experiment) identify the author, reviewer and final outcome. A closed pull request alone cannot establish the reason a prior request was refused.
- The [scripted control](https://github.com/MariusH-Dev/standards-governance-sandbox/pull/129) shows why even a correctly attributed merge cannot prove a person read the change. The runner controlled both identities.

The [manual comparison](../docs/experiment.md) covers the central cases. Repeating it will produce a new set of observations. The full audit and its automation are outside this repository.
