'use strict';
const a=require('node:assert/strict'),{bounds}=require('./observation_bounds');
const x=bounds({alphabet:2,n:3,stateBits:5});a.equal(x.possibleWords,'8');a.equal(x.minimumLargestFiber,'4');a.equal(x.globallyInjectivePossibleByCounting,false);
a.equal(bounds({alphabet:2,n:5,stateBits:5}).globallyInjectivePossibleByCounting,true);
a.equal(bounds({alphabet:37,n:20,stateBits:128}).globallyInjectivePossibleByCounting,false);
a.equal(bounds({alphabet:37,n:20,stateBits:32}).globallyInjectivePossibleByCounting,true);
a.throws(()=>bounds({alphabet:1,n:3,stateBits:5}));console.log('Observation bounds PASS');
