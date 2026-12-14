import test from 'node:test';
import assert from 'node:assert/strict';
import {compareOutput,validateScript} from '../src/services/checker.js';
test('stdout preserves leading whitespace and final newline',()=>{assert.equal(compareOutput('a\n','a').ok,false);assert.equal(compareOutput(' a\n','a\n').ok,false);assert.equal(compareOutput('a\n','a \t\r\n').ok,true);assert.ok(compareOutput('a\n','a \n').warning);});
test('script schema distinguishes empty output and missing assertions',()=>{const t={prompt:'x',starter:'',solution:'pass'};validateScript({...t,tests:[{stdout:''}]});assert.throws(()=>validateScript({...t,tests:[{stdin:[]}]}));assert.throws(()=>validateScript({...t,tests:[{stdout:'',stdin:[1]}]}));});
test('AST-only checks are valid and malformed rules are rejected',()=>{
 const t={prompt:'x',starter:'',solution:'print(1)'};
 validateScript({...t,tests:[{ast:['call:print','op:Add']}]});
 for(const ast of [[],['unknown'],[1],'call:print'])assert.throws(()=>validateScript({...t,tests:[{ast}]}));
});
