'use strict';
const a=require('node:assert/strict'),{recurrence}=require('./recurrence_diagnostics');
function oracle(h,k){let c=0;for(let i=0;i<=h.length-k;i++)for(let j=i+1;j<=h.length-k;j++)if(h.slice(i,i+k).every((v,t)=>v===h[j+t]))c++;return c;}
let comparisons=0;
for(let mask=0;mask<256;mask++){
 const h=Array.from({length:16},(_,i)=>(mask>>(i%8))&1);
 for(const row of recurrence(h)){a.equal(row.collisions,oracle(h,row.length));comparisons++;}
 a.deepEqual(recurrence(h),recurrence(h.map(x=>36-x)));
}
a.equal(recurrence(Array(16).fill(0))[0].collisions,105);
a.throws(()=>recurrence(Array(15).fill(0)));a.throws(()=>recurrence(Array(257).fill(0)));a.throws(()=>recurrence(Array(16)));
console.log(JSON.stringify({test:'recurrence',comparisons,status:'PASS'}));
