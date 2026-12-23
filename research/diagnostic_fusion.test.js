'use strict';
const a=require('node:assert/strict'),{testFusion}=require('./diagnostic_fusion');
const c=testFusion(Array(20).fill(0),'constant');a.equal(c.globalP,1);a.equal(c.tests.length,6);a.ok(c.tests.every(x=>x.p===1&&x.adjustedP===1));
const h=Array.from({length:32},(_,i)=>i%4),copy=h.slice(),r=testFusion(h,'periodic');a.deepEqual(r,testFusion(h,'periodic'));a.deepEqual(h,copy);a.equal(r.globalP,Math.min(...r.tests.map(x=>x.adjustedP)));a.ok(r.tests.every(x=>x.adjustedP>=x.p));
a.throws(()=>testFusion(h,'bad',99));a.throws(()=>testFusion(Array(20),'bad'));a.throws(()=>testFusion(h,''));
console.log('Diagnostic fusion PASS');
