'use strict';
const a=require('node:assert/strict'),{features}=require('./features');
let f=features([0,0,0,0]);a.equal(f.longest,4);a.equal(f.entropy,0);a.equal(f.lags[0].equal,3);
f=features(Array.from({length:37},(_,i)=>i));a.equal(f.chi,0);a.ok(Math.abs(f.entropy-Math.log2(37))<1e-12);a.equal(f.longest,1);a.ok(f.lags.every(x=>x.equal===0));
a.throws(()=>features([1,37]));console.log('Feature tests PASS');
