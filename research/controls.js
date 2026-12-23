'use strict';
const {createHash}=require('node:crypto');
const {stats}=require('./core');
// Deterministic independent SHA-256 counter stream for reproducible synthetic controls.
function uniform(label){let counter=0;return ()=>{for(;;){const x=createHash('sha256').update(label+':'+counter++).digest().readUInt32BE();if(x<4294967289)return x%37;}};}
function sample(n,next){return Array.from({length:n},next);}
function run(){const result=[];for(const n of [20,100,1000]){let chi=0,repeats=0;for(let i=0;i<100;i++){const s=stats(sample(n,uniform('null:'+n+':'+i)));chi+=s.chi;repeats+=s.repeat;}result.push({n,trials:100,meanChi:chi/100,expectedChi:36,meanRepeats:repeats/100,expectedRepeats:(n-1)/37});}return result;}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={uniform,sample,run};
