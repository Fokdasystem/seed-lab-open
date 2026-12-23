'use strict';
const a=require('node:assert/strict'),{fingerprint}=require('./fingerprint');
const c=fingerprint([0,0,0,0]);a.equal(c.mutualInformation,0);a.equal(c.occupiedTransitions,1);a.equal(c.meanObservedGap,1);a.equal(c.lags[0].rate,1);
const d=fingerprint([0,1,0,1,0]);a.equal(d.mutualInformation,1);a.equal(d.occupiedTransitions,2);a.equal(d.meanObservedGap,2);a.equal(d.lags[0].rate,0);a.equal(d.lags[1].rate,1);
a.equal(fingerprint([0,1,2]).meanObservedGap,null);a.throws(()=>fingerprint([0,,1]));
console.log('Fingerprint diagnostics PASS');
