import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { evaluate } from './evaluate.mjs';
import cases from './cases.json' with { type: 'json' };

const script = fileURLToPath(new URL('./check.mjs', import.meta.url));

for (const [name, decision, exitCode] of [
  ['clean', 'clean', 0],
  ['many', 'findings', 1],
  ['stale', 'incomplete', 2],
]) {
  test(`zero process exit → ${decision} (CLI exit ${exitCode})`, () => {
    const run = spawnSync(process.execPath, [script, name], { encoding: 'utf8' });
    assert.equal(run.status, exitCode, run.stderr);
    const report = JSON.parse(run.stdout);
    assert.equal(report.synthetic, true);
    assert.equal(report.input.processExit, 0);
    assert.equal(report.result.decision, decision);
    assert.equal(report.result.exitCode, run.status);
  });
}

test('the full count survives an eight-bit process exit', () => {
  const { summary, processExit } = cases.many;
  assert.equal(summary.errors, 256);
  assert.equal(summary.errors % 256, processExit);
  assert.equal(evaluate(cases.many).findings, 256);
});

test('a stale entry and a conflicting advisory value each prevent a clean result', () => {
  for (const change of [{ baselineStale: 1 }, { advisedExitCode: 1 }]) {
    const summary = { ...cases.clean.summary, ...change };
    assert.equal(evaluate({ processExit: 0, summary }).exitCode, 2);
  }
});

test('missing and malformed inputs remain incomplete', () => {
  for (const input of [
    null, {}, { processExit: 0 }, { ...cases.clean, processExit: 1 },
    ...[-1, 0.5, '0', undefined].map(errors => ({
      processExit: 0, summary: { ...cases.clean.summary, errors },
    })),
  ]) {
    assert.equal(evaluate(input).exitCode, 2);
  }
});

test('unknown scenarios never fall back to a clean report', () => {
  const run = spawnSync(process.execPath, [script, 'unknown'], { encoding: 'utf8' });
  assert.equal(run.status, 2);
  assert.match(run.stderr, /Usage/);
});
