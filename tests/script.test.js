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

import {validateTask,checkAnswer,isExecutableTask,executionTests} from '../src/services/checker.js';
test('fill validates and compares a supplied fragment',()=>{const t={type:'fill',code:'print(___)',answers:['1']};validateTask(t);assert.equal(checkAnswer(t,' 1 '),true);assert.equal(checkAnswer(t,null),false);assert.throws(()=>validateTask({...t,answers:[]}));});
test('find-error requires executable code and three hints when supplied',()=>{const t={type:'find-error',prompt:'Fix',broken_code:'print(2)',expected_output:'1\n',solution:'print(1)',tests:[{stdout:'1\n'}],hints:['a','b','c']};validateTask(t);assert.ok(isExecutableTask(t));assert.deepEqual(executionTests(t),t.tests);assert.throws(()=>checkAnswer(t,'print(1)'));assert.throws(()=>validateTask({...t,hints:['a']}));assert.throws(()=>validateTask({...t,expected_output:'2'}));});
