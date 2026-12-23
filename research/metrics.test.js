'use strict';
const a=require('node:assert/strict'),{wilson,holm}=require('./metrics');
a.deepEqual(holm([0.03,0.01,0.04]),[0.06,0.03,0.06]);a.throws(()=>holm([]));a.throws(()=>holm([NaN]));a.throws(()=>wilson(2,1));const [l,h]=wilson(5,100);a.ok(l<0.05&&h>0.05);a.ok(Math.abs(wilson(0,100)[0])<1e-12);console.log('Metrics PASS');
