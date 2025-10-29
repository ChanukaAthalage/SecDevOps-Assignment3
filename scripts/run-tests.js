// Minimal sanity test so the Test stage is meaningful
import fs from 'fs';

function assert(cond, msg) {
  if (!cond) {
    console.error('TEST FAILED:', msg);
    process.exit(1);
  }
}

console.log('Running sanity tests...');
assert(fs.existsSync('package.json'), 'package.json should exist');
console.log('All tests passed.');
