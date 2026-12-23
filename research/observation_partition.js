'use strict';
// Finite teaching automata only. Partition states by indistinguishable observation words.
function profile(labels,successors,horizon){
 if(!Array.isArray(labels)||!Array.isArray(successors)||labels.length<2||labels.length>256||successors.length!==labels.length||!Number.isInteger(horizon)||horizon<1||horizon>256)throw new RangeError('Invalid finite teaching model');
 const n=labels.length;
 for(let i=0;i<n;i++)if(!Number.isInteger(labels[i])||labels[i]<0||labels[i]>255||!Number.isInteger(successors[i])||successors[i]<0||successors[i]>=n)throw new RangeError('Invalid state definition');
 let classes=Array(n).fill(0),previous=1;const rows=[];
 for(let t=1;t<=horizon;t++){
  const groups=new Map(),sizes=[];
  classes=labels.map((v,i)=>{const key=v+':'+classes[successors[i]];if(!groups.has(key)){groups.set(key,sizes.length);sizes.push(0);}const k=groups.get(key);sizes[k]++;return k;});
  const singletonStates=sizes.filter(s=>s===1).length;
  const conditionalBits=sizes.reduce((a,s)=>a+s/n*Math.log2(s),0);
  rows.push({observations:t,distinctWords:sizes.length,singletonStates,largestClass:Math.max(...sizes),conditionalBits,stable:sizes.length===previous});
  previous=sizes.length;
 }
 return {schema:'seedlab.observation-partition.v1',states:n,rows};
}
module.exports={profile};
