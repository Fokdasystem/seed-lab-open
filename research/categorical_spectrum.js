'use strict';
const {stats}=require('./core'),{rng,shuffled}=require('./order_diagnostics');
// One-hot Fourier energy avoids treating arbitrary category labels as numerical magnitudes.
function prepare(n){
 if(!Number.isInteger(n)||n<16||n>256)throw new RangeError('Teaching spectrum length 16..256');
 const harmonics=Array.from({length:Math.floor(n/2)},(_,i)=>{const k=i+1,c=[],s=[];for(let t=0;t<n;t++){const a=2*Math.PI*k*t/n;c.push(Math.cos(a));s.push(Math.sin(a));}return {k,c,s};});
 return history=>{
  if(history.length!==n)throw new RangeError('Length mismatch');stats(history);
  let peak=0,bin=1;
  for(const {k,c,s} of harmonics){const re=new Float64Array(37),im=new Float64Array(37);for(let t=0;t<n;t++){re[history[t]]+=c[t];im[history[t]]+=s[t];}let power=0;for(let j=0;j<37;j++)power+=re[j]*re[j]+im[j]*im[j];power/=n*n;if(power>peak+1e-12){peak=power;bin=k;}}
  return {peak,bin};
 };
}
function testSpectrum(history,label,permutations=39){
 if(!Array.isArray(history)||!Number.isInteger(permutations)||permutations<19||permutations>199)throw new RangeError('Invalid spectrum experiment');
 const score=prepare(history.length),observed=score(history),next=rng(label);let exceed=0;
 for(let j=0;j<permutations;j++)if(score(shuffled(history,next)).peak>=observed.peak-1e-12)exceed++;
 return {n:history.length,permutations,...observed,p:(exceed+1)/(permutations+1)};
}
module.exports={prepare,testSpectrum};
