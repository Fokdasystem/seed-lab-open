'use strict';
const a=require('node:assert/strict'),{prepare,testSpectrum}=require('./categorical_spectrum');
const x=Array.from({length:32},(_,i)=>i%2),f=prepare(32),v=f(x);a.ok(Math.abs(v.peak-.5)<1e-12);a.equal(v.bin,16);a.deepEqual(v,f(x.map(i=>36-i)));
a.equal(f(Array(32).fill(3)).peak,0);a.equal(testSpectrum(Array(32).fill(3),'constant').p,1);a.deepEqual(testSpectrum(x,'fixed'),testSpectrum(x,'fixed'));
a.throws(()=>prepare(15));a.throws(()=>f(Array(31).fill(0)));a.throws(()=>testSpectrum(Array(32).fill(37),'bad'));a.throws(()=>testSpectrum(x,'bad',0));console.log('Categorical spectrum PASS');
