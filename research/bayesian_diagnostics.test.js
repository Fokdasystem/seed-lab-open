'use strict';
const a=require('node:assert/strict'),{compare}=require('./bayesian_diagnostics');
for(const x of compare([0,0]).evidence)a.ok(Math.abs(x.logBF-Math.log(37*(x.alphaPerCategory+1)/(37*x.alphaPerCategory+1)))<1e-12);
for(const x of compare([0,1]).evidence)a.ok(Math.abs(x.logBF-Math.log(37*x.alphaPerCategory/(37*x.alphaPerCategory+1)))<1e-12);
a.equal(compare(Array(100).fill(0)).verdict,'nonuniform_iid_favored');
a.equal(compare(Array.from({length:370},(_,i)=>i%37)).verdict,'uniform_iid_favored');
a.deepEqual(compare([0,0,1,3]),compare([3,1,0,0]));a.throws(()=>compare([0,,1]));
console.log('Bayesian diagnostics PASS');
