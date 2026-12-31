# Three reports, one process exit

A scanner exits with zero. Can the change go through? Each of the three
[synthetic inputs](cases.json) starts with that same signal. The decision
depends on the report.

Run each command separately from the repository root with Node.js 24
or later. This offline illustration needs no installation, credentials or
network connection. It reads a few counters without scanning any source code.

| Command | Report | Decision | CLI exit |
| --- | --- | --- | --- |
| `node examples/reports/check.mjs clean` | No errors, consistent summary | Clean | 0 |
| `node examples/reports/check.mjs many` | 256 forbidden imports | Findings | 1 |
| `node examples/reports/check.mjs stale` | No active errors, one stale baseline entry | Incomplete | 2 |

The last two commands deliberately return nonzero. Each writes JSON with
the simulated scanner signal in `input.processExit` and the evaluator's
decision in `result`.

**Why 256?** If a tool uses the error count as its exit value, a caller
that observes only eight bits sees `256 % 256 = 0`. The report still holds
the full count. The evaluator returns a fixed exit of 1 for findings.

**Why check the baseline?** A baseline records previously accepted findings.
In this separate example, one recorded import no longer exists. The active
error count is zero, yet the report advises failure. The evaluator asks
for a baseline review and leaves the outcome incomplete.

The [evaluator](evaluate.mjs) models only a zero process exit and a simplified
summary with integer counters. It expects the advisory value to equal the
error count for a current baseline. These examples cannot establish which
files a real scanner covered or whether a live CI workflow ran.

Run the [tests](check.test.mjs) from this directory with `node --test` or
from the repository root with `node --test examples/reports/check.test.mjs`.
