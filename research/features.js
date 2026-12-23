'use strict';
const {stats}=require('./core');
function features(a){
 const s=stats(a),n=s.n;
 const lags=[1,2,3,5,8].filter(k=>k<n).map(k=>{
 let equal=0;for(let i=k;i<n;i++)if(a[i]===a[i-k])equal++;
 return {lag:k,equal,expected:(n-k)/37};
 });
 let longest=1,run=1;for(let i=1;i<n;i++){run=a[i]===a[i-1]?run+1:1;longest=Math.max(longest,run);}
 const entropy=s.counts.reduce((sum,c)=>c?sum-(c/n)*Math.log2(c/n):sum,0);
 return {n,chi:s.chi,entropy,longest,lags};
}
module.exports={features};
