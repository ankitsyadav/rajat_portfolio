import process from 'node:process';
import { runProfileEvaluations } from '../src/data/profileEvaluations.js';

const results = runProfileEvaluations();
console.table(results.map(({ group, question, milliseconds, passed }) => ({
  group,
  question,
  'Lookup (ms)': milliseconds.toFixed(2),
  result: passed ? 'Pass' : 'Fail',
})));
const passed = results.filter((result) => result.passed).length;
console.log(`${passed}/${results.length} passed (local lookup).`);
if (passed !== results.length) process.exitCode = 1;
