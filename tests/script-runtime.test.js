import test from 'node:test';
import assert from 'node:assert/strict';
import {loadPyodide} from 'pyodide';
import {executeScript} from '../src/services/script-runtime.js';
import {readFileSync} from 'node:fs';
import {getAllLessons} from '../src/services/content.js';
import {enrichLesson} from '../src/content/foundations.js';
import {enrichAcademyLesson} from '../src/content/academy-practice.js';
test('script runtime and all executable solutions',{timeout:240000},async()=>{
 const runtime=await loadPyodide();await runtime.loadPackage('sqlite3');
 const result=await executeScript(runtime,'x=int(input("Number: "))\nprint(x, end=" \\n")',[{stdin:['2'],stdout:'2\n',variables:{x:2}},{stdin:['3'],stdout:'3\n',hidden:true}]);assert.equal(result.ok,true);assert.ok(result.cases[0].warning);assert.deepEqual(result.cases[1],{ok:true,hidden:true});
 assert.equal((await executeScript(runtime,'x=True',[{variables:{x:1}}])).ok,false);
 assert.equal((await executeScript(runtime,'input()',[{stdout:''}])).ok,false);
 assert.equal((await executeScript(runtime,'print(13)',[{stdout:'13\n',ast:['op:Sub']}])).ok,false);
 assert.equal((await executeScript(runtime,'print(19-6)',[{stdout:'13\n',ast:['op:Sub']}])).ok,true);
 assert.equal((await executeScript(runtime,'print(1)',[{ast:['comment']}])).ok,false);
 const read=f=>JSON.parse(readFileSync(new URL('../public/content/'+f,import.meta.url),'utf8'));
 const failures=[];
 for(const e of getAllLessons(read('index.json'))){const l=enrichAcademyLesson(enrichLesson(read(e.file)));for(const [i,t] of l.tasks.entries()){
 if(!['script','code','find-error'].includes(t.type))continue;
 try{assert.equal(typeof t.solution,'string');if(t.type!=='code'){assert.equal((await executeScript(runtime,t.solution,t.tests)).ok,true);}else{const globals=runtime.toPy({});try{await runtime.runPythonAsync(t.solution,{globals});for(const c of t.tests)await runtime.runPythonAsync(c,{globals});}finally{globals.destroy();}}}catch(err){failures.push(`${e.id}/${i}: ${err}`);}
 }}assert.deepEqual(failures,[]);
});
