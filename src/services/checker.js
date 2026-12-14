// Сохраняем значимые отступы Python.
const normalize = value => String(value ?? '').replace(/\r\n/g,'\n').trimEnd();
export function checkAnswer(task, answer) {
 switch(task.type){
 case 'quiz': return answer === task.answer;
 case 'fill': return typeof answer==='string'&&task.answers.some(x=>x.trim()===answer.trim());
 case 'predict': return normalize(answer)===normalize(task.answer);
 case 'fix': return task.answers.some(x=>normalize(x)===normalize(answer));
 case 'order': return Array.isArray(answer)&&answer.length===task.answer.length&&answer.every((x,i)=>x===task.answer[i]);
 default: throw new Error('Для этого задания проверка недоступна');
 }
}
export function correctAnswer(task){
 if(task.type==='quiz')return task.options[task.answer];
 if(task.type==='order')return task.answer.map(i=>task.blocks[i]).join('\n');
 return task.answers?.[0]??task.answer;
}
export {validateScript, compareOutput} from './script-runtime.js';

import {validateScript as validateExecutable} from './script-runtime.js';
export const isExecutableTask=t=>['code','script','find-error'].includes(t.type);
export function executionTests(t){return t.tests??[];}
export function validateTask(t){
 if(t.hints!==undefined&&(!Array.isArray(t.hints)||t.hints.length!==3||t.hints.some(h=>typeof h!=='string'||!h.trim())))throw Error('Invalid hints');
 if(t.type==='fill'&&(!Array.isArray(t.answers)||!t.answers.length||t.answers.some(a=>typeof a!=='string')||typeof t.code!=='string'||!t.code.includes('___')))throw Error('Invalid fill');
 if(t.type==='script')validateExecutable(t);
 if(t.type==='find-error'){
  if(typeof t.broken_code!=='string'||!t.broken_code.trim()||typeof t.expected_output!=='string')throw Error('Invalid find-error');
  validateExecutable({...t,starter:t.broken_code});
  if(!t.tests.some(c=>!c.hidden&&c.stdout===t.expected_output))throw Error('Missing expected output case');
 }
}
