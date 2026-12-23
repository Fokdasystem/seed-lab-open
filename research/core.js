'use strict';

// Statistical-only teaching interface. Categories are integers 0 through 36.
function stats(history) {
  if (!Array.isArray(history) || history.length < 2 || history.length > 100000) {
    throw new RangeError('Expected 2..100000 categorical observations');
  }
  const n = history.length;
  const counts = Array(37).fill(0);
  let repeat = 0;
  let previous = -1;
  for (let index = 0; index < n; index++) {
    const value = history[index];
    if (!Object.hasOwn(history, index) || !Number.isInteger(value) || value < 0 || value > 36) {
      throw new RangeError('Invalid categorical observation at index ' + index);
    }
    counts[value]++;
    if (value === previous) repeat++;
    previous = value;
  }
  const expected = n / counts.length;
  let chi = 0;
  for (const count of counts) {
    chi += (count - expected) ** 2 / expected;
  }
  return { n, counts, chi, repeat };
}

module.exports = Object.freeze({ stats });
