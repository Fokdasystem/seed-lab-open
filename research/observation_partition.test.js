'use strict';
const a=require('node:assert/strict'),{profile}=require('./observation_partition');
function oracle(labels,next,t){const sizes=new Map();for(let i=0;i<labels.length;i++){let p=i,w=[];for(let j=0;j<t;j++){w.push(labels[p]);p=next[p];}const k=w.join(',');sizes.set(k,(sizes.get(k)||0)+1);}const v=[...sizes.values()];return [v.length,v.filter(x=>x===1).length,Math.max(...v)];}
let comparisons=0;
for(let n=2;n<=8;n++)for(let mask=0;mask<2**n;mask++){
 const labels=Array.from({length:n},(_,i)=>(mask>>i)&1),next=labels.map((_,i)=>(i+1)%n);
 const rows=profile(labels,next,n+1).rows;
 for(let i=0;i<rows.length;i++){const r=rows[i];a.deepEqual([r.distinctWords,r.singletonStates,r.largestClass],oracle(labels,next,i+1));if(i){a.ok(r.distinctWords>=rows[i-1].distinctWords);if(rows[i-1].stable)a.equal(r.distinctWords,rows[i-1].distinctWords);}comparisons++;}
}
const graph=[1,1,0,3];const labels=[0,1,0,1];for(const row of profile(labels,graph,6).rows)a.deepEqual([row.distinctWords,row.singletonStates,row.largestClass],oracle(labels,graph,row.observations));
a.throws(()=>profile([0,,1],[1,2,0],3));a.throws(()=>profile([0,1],[1,2],3));a.throws(()=>profile([0,1],[1,0],0));
console.log(JSON.stringify({test:'observation partitions',comparisons,status:'PASS'}));
