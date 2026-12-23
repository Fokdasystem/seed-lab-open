'use strict';
const {rng,shuffled,statistics}=require('./order_diagnostics'),{prepare}=require('./categorical_spectrum'),{recurrence}=require('./recurrence_diagnostics'),{holm}=require('./metrics');
const names=Object.freeze(['lag1','lag2','halfDrift','spectrumPeak','pairCollisions','tripleCollisions']);
function testFusion(history,label,permutations=199){
 if(!Array.isArray(history)||history.length<20||history.length>256||!Number.isInteger(permutations)||permutations<199||permutations>999)throw new RangeError('Invalid fusion pilot configuration');
 const spectrum=prepare(history.length),next=rng(label);
 const score=h=>[...statistics(h),spectrum(h).peak,...recurrence(h).map(x=>x.collisions)];
 const observed=score(history),ge=names.map(()=>0);
 for(let i=0;i<permutations;i++){const ref=score(shuffled(history,next));for(let j=0;j<names.length;j++)if(ref[j]>=observed[j]-1e-10)ge[j]++;}
 const p=ge.map(x=>(x+1)/(permutations+1)),adjusted=holm(p);
 return {schema:'seedlab.diagnostic-fusion.v1',n:history.length,permutations,tests:names.map((name,i)=>({name,observed:observed[i],p:p[i],adjustedP:adjusted[i]})),globalP:Math.min(...adjusted),decision:Math.min(...adjusted)<=.05?'order_deviation_detected':'no_order_deviation_detected'};
}
module.exports={testFusion,names};
