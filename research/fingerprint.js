'use strict';
const {stats}=require('./core');
function fingerprint(history){
 const s=stats(history),n=s.n;
 const transitions=Array.from({length:37},()=>Array(37).fill(0));
 const rows=Array(37).fill(0),cols=Array(37).fill(0);
 for(let i=1;i<n;i++){const x=history[i-1],y=history[i];transitions[x][y]++;rows[x]++;cols[y]++;}
 let mutualInformation=0;
 for(let x=0;x<37;x++)for(let y=0;y<37;y++){const c=transitions[x][y];if(c)mutualInformation+=c/(n-1)*Math.log2(c*(n-1)/(rows[x]*cols[y]));}
 const lags=[1,2,3,5,8,13,21].filter(k=>k<n).map(k=>{let matches=0;for(let i=k;i<n;i++)if(history[i]===history[i-k])matches++;return {lag:k,matches,rate:matches/(n-k)};});
 const last=Array(37).fill(-1);let gaps=0,gapSum=0;
 for(let i=0;i<n;i++){const x=history[i];if(last[x]>=0){gaps++;gapSum+=i-last[x];}last[x]=i;}
 return {schema:'seedlab.fingerprint.v1',n,mutualInformation,occupiedTransitions:transitions.flat().filter(x=>x>0).length,lags,meanObservedGap:gaps?gapSum/gaps:null};
}
module.exports={fingerprint};
