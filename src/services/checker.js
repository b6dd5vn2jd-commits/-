// Сохраняем значимые отступы Python.
const normalize = value => String(value ?? '').replace(/\r\n/g,'\n').trimEnd();
export function checkAnswer(task, answer) {
 switch(task.type){
 case 'quiz': return answer === task.answer;
 case 'fill': return task.answers.some(x=>x.trim()===answer.trim());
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
