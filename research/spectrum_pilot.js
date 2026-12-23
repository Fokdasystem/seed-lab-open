'use strict';
const {rng}=require('./order_diagnostics'),{testSpectrum}=require('./categorical_spectrum'),{wilson}=require('./metrics');
function run(){
 const rows=[];for(const n of [32,128])for(const kind of ['iid','iid_skew','periodic']){let rejected=0;const trials=50;
 for(let i=0;i<trials;i++){const label=JSON.stringify(['spectrum-pilot-v1',n,kind,i]),next=rng(label+':sample');const history=Array.from({length:n},(_,j)=>{const x=next(37);return kind==='iid_skew'&&next(4)===0?0:kind==='periodic'&&next(2)===0?j%4:x;});if(testSpectrum(history,label+':permutation').p<=.05)rejected++;}
 rows.push({n,kind,trials,rejected,rate:rejected/trials,interval95:wilson(rejected,trials)});}
 return {schema:'seedlab.spectrum-pilot.v1',permutations:39,alpha:.05,score:'maximum one-hot Fourier energy across nonzero nonnegative frequency bins',rows};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run};
