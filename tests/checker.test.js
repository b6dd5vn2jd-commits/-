import test from 'node:test';
import assert from 'node:assert/strict';
import {checkAnswer} from '../src/services/checker.js';
test('quiz',()=>{assert.equal(checkAnswer({type:'quiz',answer:1},1),true);assert.equal(checkAnswer({type:'quiz',answer:1},0),false)});
test('fill',()=>assert.equal(checkAnswer({type:'fill',answers:['return']},' return '),true));
test('predict',()=>assert.equal(checkAnswer({type:'predict',answer:'6'},'6\n'),true));
test('fix preserves indentation',()=>assert.equal(checkAnswer({type:'fix',answers:['def f():\n    pass']},'def f():\npass'),false));
test('order',()=>{assert.equal(checkAnswer({type:'order',answer:[2,0,1]},[2,0,1]),true);assert.equal(checkAnswer({type:'order',answer:[2,0,1]},[0,2,1]),false)});
test('code is not evaluated',()=>assert.throws(()=>checkAnswer({type:'code'},'pass')));