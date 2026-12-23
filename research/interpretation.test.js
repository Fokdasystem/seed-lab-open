'use strict';
const a=require('node:assert/strict'),{interpret}=require('./interpretation');
a.equal(interpret([.03,.8],100).status,'no_deviation_detected');
a.equal(interpret([.01,.8],20).status,'deviation_detected');
a.equal(interpret([.5,.8],20).status,'limited_data');
a.equal(interpret([.5],1000).generator,'unknown');
a.throws(()=>interpret([NaN],100));a.throws(()=>interpret([],100));
console.log('Interpretation tests PASS');
