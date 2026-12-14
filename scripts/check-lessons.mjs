import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {getAllLessons} from '../src/services/content.js';
import {enrichLesson} from '../src/content/foundations.js';
import {enrichAcademyLesson} from '../src/content/academy-practice.js';
import {validateScript,validateTask} from '../src/services/checker.js';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const map=read('../docs/CURRICULUM_MAP.json');
const ledger=Object.fromEntries(map.flatMap(x=>x.introduces.map(c=>[c,x.order])));
const records=[];
for(const entry of getAllLessons(read('../public/content/index.json'))){
 const l=enrichAcademyLesson(enrichLesson(read('../public/content/'+entry.file)));
 const order=map.find(x=>x.id===l.id)?.order;
 if(!order)throw Error('Missing map entry '+l.id);
 for(const [i,t] of l.tasks.entries()){
  if(t.type==='script')validateScript(t);
  if(t.type==='find-error')validateTask(t);
  if(l.revision&&['fix','fill'].includes(t.type))for(const answer of t.answers)records.push({id:l.id,i,key:'answer',code:t.type==='fill'?t.code.replace('___',answer):answer,order,strict:true});
  for(const key of ['code','starter','solution'])if(!(t.type==='fix'&&key==='code'&&l.revision)&&typeof t[key]==='string'&&['code','script','predict','fix','find-error'].includes(t.type))records.push({id:l.id,i,key,code:t[key],order,strict:!!l.revision||(t.type==='script'&&key==='solution')});
 }
}
const result=spawnSync('python3',[new URL('./lesson-ast.py',import.meta.url).pathname],{input:JSON.stringify({ledger,records}),encoding:'utf8',maxBuffer:10*1024*1024});
if(result.error)throw result.error;process.stdout.write(result.stdout??'');process.stderr.write(result.stderr??'');process.exitCode=result.status??1;
