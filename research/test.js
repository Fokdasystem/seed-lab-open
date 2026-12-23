'use strict';
const assert = require('node:assert/strict');
const core = require('./core');

assert.deepEqual(Object.keys(core), ['stats']);
assert.equal(core.factories, undefined);
assert.equal(core.analyze, undefined);
assert.throws(() => core.stats([1]));
assert.throws(() => core.stats([0, 37]));
assert.throws(() => core.stats([0, , 1]));
assert.throws(() => core.stats([0, NaN]));
assert.throws(() => core.stats([0, 0.5]));
assert.throws(() => core.stats(Array(100001).fill(0)));
assert.equal(core.stats(Array(100000).fill(0)).repeat, 99999);
assert.equal(core.stats(Array.from({ length: 37 }, (_, i) => i)).chi, 0);

let checks = 0;
for (let n = 2; n <= 8; n++) {
  for (let mask = 0; mask < 2 ** n; mask++) {
    const history = Object.freeze(Array.from({ length: n }, (_, i) => (mask >> i) & 1));
    const r = core.stats(history);
    const counts = Array.from({ length: 37 }, (_, k) => history.filter(x => x === k).length);
    const expectedChi = 37 * counts.reduce((sum, c) => sum + c * c, 0) / n - n;
    assert.equal(r.n, n);
    assert.deepEqual(r.counts, counts);
    assert.ok(Math.abs(r.chi - expectedChi) < 1e-10);
    assert.equal(r.repeat, history.slice(1).filter((x, i) => x === history[i]).length);
    const renamed = core.stats(history.map(x => 36 - x));
    assert.ok(Math.abs(r.chi - renamed.chi) < 1e-10);
    assert.equal(renamed.repeat, r.repeat);
    checks++;
  }
}
console.log(JSON.stringify({ test: 'statistical-only core', checks, status: 'PASS' }));
