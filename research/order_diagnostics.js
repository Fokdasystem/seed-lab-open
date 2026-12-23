'use strict';
const {createHash}=require('node:crypto'),{stats}=require('./core');
function rng(label){
 if(typeof label!=='string'||!label.length)throw new RangeError('Invalid label');
 let counter=0,buf=Buffer.alloc(0),offset=0;
 return bound=>{
  if(!Number.isInteger(bound)||bound<1||bound>4294967296)throw new RangeError('Invalid bound');
  const limit=4294967296-4294967296%bound;
  for(;;){if(offset===buf.length){buf=createHash('sha256').update(JSON.stringify(['order-v1',label,counter++])).digest();offset=0;}const x=buf.readUInt32BE(offset);offset+=4;if(x<limit)return x%bound;}
 };
}
function shuffled(history,next){const a=history.slice();for(let i=a.length-1;i>0;i--){const j=next(i+1);if(!Number.isInteger(j)||j<0||j>i)throw new RangeError('Invalid random index');[a[i],a[j]]=[a[j],a[i]];}return a;}
function statistics(history){
 const {n,counts}=stats(history);if(n<20)throw new RangeError('Minimum length 20');
 const same=counts.reduce((s,c)=>s+c*(c-1),0)/(n*(n-1));
 const lag=[1,2].map(k=>{let matches=0;for(let i=k;i<n;i++)if(history[i]===history[i-k])matches++;return Math.abs(matches-(n-k)*same);});
 const cut=Math.floor(n/2),first=Array(37).fill(0);for(let i=0;i<cut;i++)first[history[i]]++;
 let drift=0;for(let x=0;x<37;x++){if(counts[x]){const e=counts[x]*cut/n,d=first[x]-e;drift+=d*d*(1/e+1/(counts[x]-e));}}
 return [...lag,drift];
}
function testOrder(history,label,permutations=99){
 if(!Number.isInteger(permutations)||permutations<19||permutations>9999)throw new RangeError('Invalid permutation count');
 const observed=statistics(history),next=rng(label),counts=[0,0,0];
 for(let i=0;i<permutations;i++){const ref=statistics(shuffled(history,next));for(let j=0;j<3;j++)if(ref[j]>=observed[j]-1e-10)counts[j]++;}
 const p=counts.map(c=>(c+1)/(permutations+1)),adjustedP=Math.min(1,3*Math.min(...p));
 return {schema:'seedlab.order-diagnostics.v1',n:history.length,permutations,observed,p,adjustedP};
}
module.exports={rng,shuffled,statistics,testOrder};
