'use strict';
const {rng}=require('./order_diagnostics'),{testFusion,names}=require('./diagnostic_fusion'),{compare}=require('./bayesian_diagnostics'),{wilson}=require('./metrics');
function run(){
 const rows=[],trials=50,permutations=199;
 for(const n of [32,128])for(const kind of ['iid','iid_skew','serial_copy','periodic','repeated_blocks','shift']){
  let fusion=0,anyRaw=0,bayesNonuniform=0,bayesUniform=0;const raw=names.map(()=>0);
  for(let i=0;i<trials;i++){
   const label=JSON.stringify(['fusion-pilot-v1',n,kind,i]),next=rng(label+':sample');let prev=0;
   const h=Array.from({length:n},(_,j)=>{
    const x=next(37);
    if(kind==='iid_skew'&&next(4)===0)return prev=0;
    if(kind==='serial_copy'&&j>0&&next(4)===0)return prev;
    if(kind==='periodic'&&next(2)===0)return prev=j%4;
    if(kind==='shift')return prev=j<n/2?next(18):18+next(19);
    return prev=x;
   });
   if(kind==='repeated_blocks')for(let j=8;j<n;j+=16)for(let k=0;k<8&&j+k<n;k++)h[j+k]=h[j+k-8];
   const r=testFusion(h,label+':permutations',permutations);if(r.globalP<=.05)fusion++;if(r.tests.some(x=>x.p<=.05))anyRaw++;
   r.tests.forEach((x,k)=>{if(x.p<=.05)raw[k]++;});
   const b=compare(h);if(b.verdict==='nonuniform_iid_favored')bayesNonuniform++;if(b.verdict==='uniform_iid_favored')bayesUniform++;
  }
  rows.push({n,kind,trials,fusion,interval95:wilson(fusion,trials),anyRaw,raw:Object.fromEntries(names.map((x,k)=>[x,raw[k]])),bayesNonuniform,bayesUniform,bayesInconclusive:trials-bayesNonuniform-bayesUniform});
 }
 return {schema:'seedlab.fusion-pilot.v1',scope:'synthetic diagnostics only',alpha:.05,permutations,correction:'Holm across six conditional tests',bayes:'separate IID model comparison; not combined with permutation tests',rows};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run};
