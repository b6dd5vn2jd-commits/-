import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {getAllLessons} from '../src/services/content.js';
import {checkAnswer,validateTask} from '../src/services/checker.js';
import {practiceRecords,enrichAcademyLesson} from '../src/content/academy-practice.js';
const root=new URL('../public/content/',import.meta.url),read=f=>JSON.parse(readFileSync(new URL(f,root),'utf8'));
const index=read('index.json'),lessons=getAllLessons(index);
test('nine coherent stages and unique lesson identifiers',()=>{
 assert.equal(index.levels.length,9);
 assert.equal(lessons.filter(l=>!l.revision).length+lessons.filter(l=>l.revision&& !l.id.startsWith('map-')).length,180);
 assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);
 assert.equal(new Set(lessons.map(l=>l.file)).size,lessons.length);
 assert.deepEqual(new Set(lessons.map(l=>l.file)),new Set(readdirSync(root).filter(f=>f.endsWith('.json')&&f!=='index.json')));
});
test('every lesson is loadable and every task has a valid schema',()=>{
 for(const entry of lessons){
  const l=read(entry.file);
  assert.equal(l.id,entry.id);assert.equal(l.title,entry.title);
  assert.ok(l.theory&&l.example&&l.tasks.length,entry.id);
  for(const t of l.tasks){
   if(t.type==='find-error'||t.hints!==undefined)validateTask(t);
   assert.ok(['quiz','fill','predict','fix','order','code','script','find-error'].includes(t.type),entry.id);
   if(['code','script','find-error'].includes(t.type)){assert.equal(typeof (t.type==='find-error'?t.broken_code:t.starter),'string',entry.id);assert.ok(Array.isArray(t.tests)&&t.tests.length,entry.id)}
   else{const answer=t.type==='fill'||t.type==='fix'?t.answers[0]:t.answer;assert.ok(checkAnswer(t,answer),entry.id);if(t.type==='quiz')assert.ok(t.answer>=0&&t.answer<t.options.length,entry.id)}
  }
 }
});
test('new source-backed lessons have runnable solutions and multiple checks',()=>{
 const newLessons=lessons.filter(x=>x.source);
 assert.equal(newLessons.length,120);
 for(const item of newLessons){const l=read(item.file);assert.equal(l.source,item.source);const code=l.tasks.find(t=>t.type==='code');assert.ok(code.solution&&code.tests.length>=2,item.id)}
});

test('academy scope and estimated hours',()=>{
 assert.equal(lessons.filter(l=>l.academy).length,96);
 assert.equal(lessons.filter(l=>l.project).length,30);
 assert.equal(lessons.filter(l=>l.local).length,30);
 assert.ok(lessons.every(l=>l.minutes>0));
 assert.ok(Math.abs(index.levels.reduce((n,l)=>n+l.plannedHours,0)-lessons.reduce((n,l)=>n+l.minutes,0)/60)<1e-8);
});

console.log('ACADEMY_TASK_COUNT='+ (lessons.reduce((n,item)=>n+enrichAcademyLesson(read(item.file)).tasks.length,0)+60));

test('all new lessons contain two independent reinforcement exercises',()=>{
 const newIds=lessons.filter(l=>l.academy).map(l=>l.id);
 assert.equal(practiceRecords.length,96);
 assert.deepEqual(new Set(practiceRecords.map(r=>r[0])),new Set(newIds));
 for(const entry of lessons.filter(l=>l.academy)){
  const original=read(entry.file),l=enrichAcademyLesson(original);
  assert.equal(l.tasks.length,original.tasks.length+2,entry.id);
  for(const t of l.tasks.filter(t=>t.type==='quiz'||t.type==='predict'))assert.ok(checkAnswer(t,t.answer),entry.id);
 }
 assert.ok(lessons.filter(l=>l.revision).every(l=>read(l.file).tasks.length>=5));
});
