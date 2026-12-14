import test from 'node:test';
import assert from 'node:assert/strict';
import {compareOutput,validateScript} from '../src/services/checker.js';
test('stdout preserves leading whitespace and final newline',()=>{assert.equal(compareOutput('a\n','a').ok,false);assert.equal(compareOutput(' a\n','a\n').ok,false);assert.equal(compareOutput('a\n','a \t\r\n').ok,true);assert.ok(compareOutput('a\n','a \n').warning);});
test('script schema distinguishes empty output and missing assertions',()=>{const t={prompt:'x',starter:'',solution:'pass'};validateScript({...t,tests:[{stdout:''}]});assert.throws(()=>validateScript({...t,tests:[{stdin:[]}]}));assert.throws(()=>validateScript({...t,tests:[{stdout:'',stdin:[1]}]}));});
