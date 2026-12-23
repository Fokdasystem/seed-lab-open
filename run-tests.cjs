'use strict';
const {readdirSync}=require('node:fs'),{execFileSync}=require('node:child_process'),path=require('node:path');
const dir=path.join(__dirname,'research'),tests=['test.js',...readdirSync(dir).filter(x=>x.endsWith('.test.js')).sort()];
for(const name of readdirSync(dir).filter(x=>x.endsWith('.js')).sort())execFileSync(process.execPath,['--check',path.join(dir,name)],{stdio:'inherit'});
for(const name of tests)execFileSync(process.execPath,[path.join(dir,name)],{stdio:'inherit'});
console.log('Review candidate test suites: '+tests.length+' PASS');
