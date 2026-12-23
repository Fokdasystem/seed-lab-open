'use strict';
function wilson(k,n){if(!Number.isSafeInteger(k)||!Number.isSafeInteger(n)||n<1||k<0||k>n)throw new RangeError('Invalid counts');const z=1.959963984540054,p=k/n,d=1+z*z/n,c=(p+z*z/(2*n))/d,h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return [Math.max(0,c-h),Math.min(1,c+h)];}
function validateP(p){if(!Array.isArray(p)||!p.length)throw new RangeError('Invalid p values');for(let i=0;i<p.length;i++)if(!Object.hasOwn(p,i)||!Number.isFinite(p[i])||p[i]<0||p[i]>1)throw new RangeError('Invalid p values');}
function holm(p){validateP(p);const order=p.map((v,i)=>({v,i})).sort((a,b)=>a.v-b.v),out=[];let last=0;order.forEach(({v,i},j)=>{last=Math.max(last,Math.min(1,v*(p.length-j)));out[i]=last;});return out;}
module.exports={wilson,holm,validateP};
