'use strict';
const {validateP}=require('./metrics');
function interpret(pValues,n){
 if(!Number.isSafeInteger(n)||n<2)throw new RangeError('Invalid evidence');
 validateP(pValues);
 const adjusted=Math.min(1,pValues.reduce((m,p)=>Math.min(m,p),1)*pValues.length);
 return {adjustedP:adjusted,method:'Bonferroni',status:adjusted<=0.05?'deviation_detected':n<100?'limited_data':'no_deviation_detected',generator:'unknown'};
}
module.exports={interpret};
