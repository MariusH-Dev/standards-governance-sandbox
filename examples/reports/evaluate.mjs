function incomplete(reason) {
  return { decision: 'incomplete', exitCode: 2, reason };
}

// This exercise isolates one question. What can a zero process exit hide?
export function evaluate(input) {
  if (input?.processExit !== 0) {
    return incomplete('Expected a zero process exit for this exercise.');
  }

  const { errors, baselineStale, advisedExitCode } = input.summary ?? {};
  const counts = [errors, baselineStale, advisedExitCode];
  if (!counts.every(n => Number.isSafeInteger(n) && n >= 0)) {
    return incomplete('Missing or invalid summary counts.');
  }
  if (baselineStale > 0) {
    return incomplete('A baseline entry no longer matches. Review the baseline.');
  }
  if (advisedExitCode !== errors) {
    return incomplete('The advisory value disagrees with the error count.');
  }
  if (errors > 0) {
    return { decision: 'findings', exitCode: 1, findings: errors };
  }
  return { decision: 'clean', exitCode: 0, findings: 0 };
}
