const a=require('node:assert/strict'),c=require('./controls'),{stats}=require('./core');
a.deepEqual(c.sample(100,c.uniform('a')),c.sample(100,c.uniform('a')));
a.notDeepEqual(c.sample(100,c.uniform('a')),c.sample(100,c.uniform('b')));
const s=stats(c.sample(100,()=>0));a.equal(s.repeat,99);a.ok(Math.abs(s.chi-3600)<1e-8);
console.log('Synthetic control smoke tests PASS');
