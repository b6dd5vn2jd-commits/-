import {useState,useEffect,useRef} from 'react';
import {checkAnswer,correctAnswer} from '../services/checker.js';
import CodeEditor from '../components/CodeEditor.jsx';
import {runPython} from '../services/python.js';
export default function TaskRenderer({task,onNext}){
 const [answer,setAnswer]=useState(()=>task.type==='quiz'?null:task.type==='order'?[]:task.type==='fix'?task.code:task.type==='code'?task.starter:'');
 const [feedback,setFeedback]=useState(null),[hint,setHint]=useState(false);
 const [running,setRunning]=useState(false),[status,setStatus]=useState(''),[execution,setExecution]=useState(null);
 const controller=useRef(null);
 useEffect(()=>()=>controller.current?.abort(),[]);
 const locked=feedback!==null;
 const pending=task.type==='code';
 const ready=task.type==='quiz'?answer!==null:task.type==='order'?answer.length===task.blocks.length:task.type==='predict'?true:typeof answer==='string'&&answer.trim().length>0;
 const prompts={fill:'Заполни пропуск',predict:'Что выведет код?',fix:'Исправь ошибку',order:'Собери код',code:'Напиши код'};
 async function check(){
 if(locked||!ready||running)return;
 if(!pending){setFeedback(checkAnswer(task,answer));return;}
 const c=new AbortController();controller.current=c;setRunning(true);setExecution(null);
 try{const result=await runPython(answer,task.tests??[],setStatus,c.signal);if(!c.signal.aborted){setExecution(result);setFeedback(result.ok);}}
 catch(e){if(!c.signal.aborted)setExecution({message:e.message});}
 finally{if(!c.signal.aborted){setRunning(false);setStatus('');}}
 }
 return <div className="page">
 <h2>{task.question??task.prompt??prompts[task.type]}</h2>
 {['fill','predict'].includes(task.type)&&<pre>{task.code}</pre>}
 {task.type==='quiz'&&<div className="task-options">{task.options.map((x,i)=><button key={i} disabled={locked} aria-pressed={answer===i} className={answer===i?'selected':''} onClick={()=>setAnswer(i)}>{x}</button>)}</div>}
 {task.type==='fill'&&<input className="answer-input" aria-label="Пропуск" value={answer} disabled={locked} onChange={e=>setAnswer(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false}/>}
 {task.type==='predict'&&<textarea className="answer-input" aria-label="Ответ" rows={task.type==='predict'?3:8} value={answer} disabled={locked} onChange={e=>setAnswer(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false}/>}
 {['fix','code'].includes(task.type)&&<CodeEditor value={answer} onChange={setAnswer} disabled={locked||running}/>}
 {task.type==='order'&&<><div className="panel"><h3>Твой порядок</h3>{answer.map((id,i)=><button className="block-option" key={id} disabled={locked} onClick={()=>setAnswer(a=>a.filter((_,j)=>j!==i))}><code>{task.blocks[id]}</code> ×</button>)}</div><div className="task-options">{task.blocks.map((block,i)=>!answer.includes(i)&&<button className="block-option" key={i} disabled={locked} onClick={()=>setAnswer(a=>[...a,i])}><code>{block}</code></button>)}</div></>}
 {task.hint&&<><button onClick={()=>setHint(x=>!x)}>{hint?'Скрыть подсказку':'Подсказка'}</button>{hint&&<p>{task.hint}</p>}</>}
 {status&&<p role="status">{status}</p>}
 {execution&&<div className="panel" role="status">{execution.message&&<pre className="python-output">{execution.message}</pre>}{execution.output&&<pre className="python-output">{execution.output}</pre>}</div>}
 {locked?<><div className={'feedback '+(feedback?'correct':'incorrect')} role="status"><strong>{feedback?'Правильно!':'Неверно'}</strong>{!feedback&&!pending&&<pre>{correctAnswer(task)}</pre>}<p>{task.explain??(pending?(feedback?'Все автотесты пройдены.':'Код не прошёл проверку.'):'')}</p></div><button className="primary" onClick={()=>onNext(feedback?'correct':'incorrect')}>Дальше</button></>:<button className="primary" disabled={!ready||running} onClick={check}>{running?'Выполняется…':'Проверить'}</button>}
 </div>;
}