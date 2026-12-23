'use strict';
const a=require('node:assert/strict'),{multiscale,scores}=require('./multiscale');
a.equal(multiscale(Array(80).fill(0)).scales[2].divergence,0);
const x=multiscale([...Array(20).fill(0),...Array(20).fill(1)]);a.equal(x.scales[0].divergence,40);
a.equal(multiscale(Array(19).fill(0)).scales.length,0);a.equal(scores(Array(80).fill(1)).length,5);
a.throws(()=>scores([0,,1]));console.log('Multiscale PASS');
