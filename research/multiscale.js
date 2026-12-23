'use strict';
const {stats}=require('./core'),{fingerprint}=require('./fingerprint');
function multiscale(history){
 const {n,counts,chi}=stats(history),f=fingerprint(history),scales=[];
 for(const blocks of [2,4,8]){
  if(n<blocks*10)continue;
  let divergence=0;
  for(let b=0;b<blocks;b++){
   const start=Math.floor(b*n/blocks),end=Math.floor((b+1)*n/blocks),s=stats(history.slice(start,end));
   for(let x=0;x<37;x++){const expected=(end-start)*counts[x]/n;if(expected)divergence+=(s.counts[x]-expected)**2/expected;}
  }
  scales.push({blocks,divergence});
 }
 return {n,chi,mutualInformation:f.mutualInformation,scales};
}
function scores(history){const s=multiscale(history);return [s.chi,s.mutualInformation,...s.scales.map(x=>x.divergence)];}
module.exports={multiscale,scores};
