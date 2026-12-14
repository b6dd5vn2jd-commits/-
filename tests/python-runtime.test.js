import test from 'node:test';
import assert from 'node:assert/strict';
import {loadPyodide} from 'pyodide';
import {readFileSync} from 'node:fs';
import {getAllLessons} from '../src/services/content.js';
const root=new URL('../public/content/',import.meta.url);
const read=f=>JSON.parse(readFileSync(new URL(f,root),'utf8'));
test('new exercises execute in real Pyodide', {timeout:180000}, async()=>{
 const runtime=await loadPyodide();
 await runtime.loadPackage('sqlite3');
 for(const item of getAllLessons(read('index.json')).filter(x=>x.source)){
  const task=read(item.file).tasks.find(t=>t.type==='code');
  const globals=runtime.toPy({});
  try{
   await runtime.runPythonAsync(task.solution,{globals});
   for(const check of task.tests)await runtime.runPythonAsync(check,{globals});
  }catch(error){assert.fail(item.id+': '+error)}
  finally{globals.destroy()}
 }
});
test('pre-supplied input works with Pyodide', {timeout:120000}, async()=>{
 const runtime=await loadPyodide();
 const lines=['Глеб'];
 runtime.setStdin({stdin:()=>lines.length?lines.shift():null});
 assert.equal(await runtime.runPythonAsync('input()'),'Глеб');
});

import {practiceRecords} from '../src/content/academy-practice.js';
test('all 96 predicted outputs match real Python and SQLite', {timeout:180000}, async()=>{
 const runtime=await loadPyodide();
 await runtime.loadPackage('sqlite3');
 for(const [id,code,expected] of practiceRecords){
  let output=[];runtime.setStdout({batched:v=>output.push(v)});
  const globals=runtime.toPy({});
  try{await runtime.runPythonAsync(code,{globals});assert.equal(output.join('\n'),expected,id)}
  catch(e){assert.fail(id+': '+e)}
  finally{globals.destroy()}
 }
});
