'use strict';
const {stats}=require('./core');
// Descriptive collision counts for overlapping categorical words; no continuation model.
function recurrence(history){
 const {n}=stats(history);if(n<16||n>256)throw new RangeError('Recurrence pilot length 16..256');
 return [2,3].map(length=>{
  const counts=new Map();let collisions=0;
  for(let i=0;i<=n-length;i++){
   let key=0;for(let j=0;j<length;j++)key=37*key+history[i+j];
   const seen=counts.get(key)||0;collisions+=seen;counts.set(key,seen+1);
  }
  return {length,windows:n-length+1,distinct:counts.size,collisions};
 });
}
module.exports={recurrence};
