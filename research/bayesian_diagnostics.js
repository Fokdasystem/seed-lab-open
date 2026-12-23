'use strict';
const {stats}=require('./core');
// Compare two IID categorical models only; the result says nothing about generator identity.
function compare(history){
 const {n,counts}=stats(history),threshold=Math.log(10);
 const evidence=[.5,1,2].map(alpha=>{
  let logBF=n*Math.log(37);
  for(const c of counts)for(let i=0;i<c;i++)logBF+=Math.log(alpha+i);
  for(let i=0;i<n;i++)logBF-=Math.log(37*alpha+i);
  return {alphaPerCategory:alpha,logBF};
 });
 const verdict=evidence.every(x=>x.logBF>threshold)?'nonuniform_iid_favored':evidence.every(x=>x.logBF< -threshold)?'uniform_iid_favored':'inconclusive';
 return {schema:'seedlab.bayesian-diagnostics.v1',n,scope:'relative evidence under IID assumption',thresholdLogBF:threshold,evidence,verdict};
}
module.exports={compare};
