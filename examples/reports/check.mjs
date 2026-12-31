import cases from './cases.json' with { type: 'json' };
import { evaluate } from './evaluate.mjs';

const args = process.argv.slice(2);
const name = args[0];
if (args.length !== 1 || !Object.hasOwn(cases, name)) {
  console.error('Usage: node check.mjs <clean|many|stale>');
  process.exitCode = 2;
} else {
  const input = cases[name];
  const result = evaluate(input);
  console.log(JSON.stringify({ synthetic: true, name, input, result }, null, 2));
  process.exitCode = result.exitCode;
}
