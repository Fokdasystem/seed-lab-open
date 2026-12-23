'use strict';
// Counting bound, not an estimator of recoverability or entropy of a device.
function bounds({alphabet,n,stateBits}){
 if(!Number.isInteger(alphabet)||alphabet<2||alphabet>65536||!Number.isInteger(n)||n<1||n>10000||!Number.isInteger(stateBits)||stateBits<1||stateBits>65536)throw new RangeError('Invalid counting domain');
 const words=BigInt(alphabet)**BigInt(n),states=1n<<BigInt(stateBits);
 return {alphabet,n,stateBits,possibleWords:words.toString(),possibleStates:states.toString(),maximumInformationBits:n*Math.log2(alphabet),globallyInjectivePossibleByCounting:states<=words,minimumLargestFiber:((states+words-1n)/words).toString()};
}
module.exports={bounds};
