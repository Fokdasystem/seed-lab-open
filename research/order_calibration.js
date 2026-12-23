'use strict';
const {rng,testOrder}=require('./order_diagnostics'),{wilson}=require('./metrics');
const kinds=['iid_uniform','iid_skew','serial_copy','serial_no_repeat','temporal_shift'];
function sample(n,kind,label){
 const next=rng(label);let prev=0;
 return Array.from({length:n},(_,i)=>{
  let x=next(37);
  if(kind==='iid_skew'&&next(4)===0)x=0;
  if(kind==='serial_copy'&&i>0&&next(4)===0)x=prev;
  if(kind==='serial_no_repeat'&&i>0){x=next(36);if(x>=prev)x++;}
  if(kind==='temporal_shift')x=i<Math.floor(n/2)?next(18):18+next(19);
  return prev=x;
 });
}
function run(){
 const rows=[],trials=100,permutations=99;
 for(const n of [20,100,1000])for(const kind of kinds){let rejected=0;
  for(let i=0;i<trials;i++){const label=JSON.stringify(['order-cal-v1',n,kind,i]);const history=sample(n,kind,label+':sample');if(testOrder(history,label+':permutation',permutations).adjustedP<=.05+1e-12)rejected++;}
  rows.push({n,kind,trials,rejected,rate:rejected/trials,interval95:wilson(rejected,trials)});
 }
 return {schema:'seedlab.order-calibration.v1',permutations,alpha:.05,correction:'Bonferroni across three prespecified scores',null:'exchangeability conditional on category counts',rows};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run};
