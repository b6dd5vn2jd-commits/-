import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {foundations,enrichLesson,readingFor} from '../src/content/foundations.js';
import {getAllLessons} from '../src/services/content.js';
import {loadPyodide} from 'pyodide';
const root=new URL('../public/content/',import.meta.url);
const read=file=>JSON.parse(readFileSync(new URL(file,root),'utf8'));
test('all 60 original lessons have individual study guides and compatible tasks',()=>{
 const legacy=getAllLessons(read('index.json')).filter(x=>!x.source);
 assert.equal(legacy.length,60);
 assert.equal(foundations.length,60);
 assert.deepEqual(new Set(foundations.map(x=>x.id)),new Set(legacy.map(x=>x.id)));
 for(const entry of legacy){
  const lesson=read(entry.file),enriched=enrichLesson(lesson),s=enriched.study;
  assert.ok(s.goal&&s.explanation&&s.example&&s.output&&s.mistake&&readingFor(s),entry.id);
  assert.deepEqual(enriched.tasks.slice(0,-1),lesson.tasks,entry.id);
  assert.ok(s.practice.solution&&s.practice.tests.length>=2,entry.id);
 }
});
test('all study examples and practice solutions execute in Python', {timeout:180000}, async()=>{
 const runtime=await loadPyodide();
 for(const s of foundations){
  let output=[];runtime.setStdout({batched:v=>output.push(v)});
  const exampleGlobals=runtime.toPy({});
  try{await runtime.runPythonAsync(s.example,{globals:exampleGlobals});assert.equal(output.join('\n'),s.output,s.id+' output')}
  catch(e){assert.fail(s.id+' example: '+e)}
  finally{exampleGlobals.destroy()}
  const globals=runtime.toPy({});
  try{await runtime.runPythonAsync(s.practice.solution,{globals});for(const t of s.practice.tests)await runtime.runPythonAsync(t,{globals})}
  catch(e){assert.fail(s.id+' practice: '+e)}
  finally{globals.destroy()}
 }
});
