import {useState} from 'react';
import {checkAnswer,correctAnswer} from '../services/checker.js';
export default function TaskRenderer({task,onNext}){
 const [answer,setAnswer]=useState(()=>task.type==='quiz'?null:task.type==='order'?[]:task.type==='fix'?task.code:task.type==='code'?task.starter:'');
 const [feedback,setFeedback]=useState(null),[hint,setHint]=useState(false);
 const locked=feedback!==null;
 const pending=task.type==='code';
 const ready=task.type==='quiz'?answer!==null:task.type==='order'?answer.length===task.blocks.length:task.type==='predict'?true:typeof answer==='string'&&answer.trim().length>0;
 const prompts={fill:'Заполни пропуск',predict:'Что выведет код?',fix:'Исправь ошибку',order:'Собери код',code:'Напиши код'};
 function check(){if(!locked&&ready&&!pending)setFeedback(checkAnswer(task,answer));}
 return <div className="page">
 <h2>{task.question??task.prompt??prompts[task.type]}</h2>
 {['fill','predict'].includes(task.type)&&<pre>{task.code}</pre>}
 {task.type==='quiz'&&<div className="task-options">{task.options.map((x,i)=><button key={i} disabled={locked} aria-pressed={answer===i} className={answer===i?'selected':''} onClick={()=>setAnswer(i)}>{x}</button>)}</div>}
 {task.type==='fill'&&<input className="answer-input" aria-label="Пропуск" value={answer} disabled={locked} onChange={e=>setAnswer(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false}/>}
 {['predict','fix','code'].includes(task.type)&&<textarea className="answer-input" aria-label="Ответ" rows={task.type==='predict'?3:8} value={answer} disabled={locked} onChange={e=>setAnswer(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false}/>}
 {task.type==='order'&&<><div className="panel"><h3>Твой порядок</h3>{answer.map((id,i)=><button className="block-option" key={id} disabled={locked} onClick={()=>setAnswer(a=>a.filter((_,j)=>j!==i))}><code>{task.blocks[id]}</code> ×</button>)}</div><div className="task-options">{task.blocks.map((block,i)=>!answer.includes(i)&&<button className="block-option" key={i} disabled={locked} onClick={()=>setAnswer(a=>[...a,i])}><code>{block}</code></button>)}</div></>}
 {task.hint&&<><button onClick={()=>setHint(x=>!x)}>{hint?'Скрыть подсказку':'Подсказка'}</button>{hint&&<p>{task.hint}</p>}</>}
 {pending?<><p>Автотесты Python будут доступны на шаге 3. Ответ пока не оценивается.</p><button className="primary" onClick={()=>onNext('skipped')}>Пропустить пока</button></>:locked?<><div className={'feedback '+(feedback?'correct':'incorrect')} role="status"><strong>{feedback?'Правильно!':'Неверно'}</strong>{!feedback&&<pre>{correctAnswer(task)}</pre>}<p>{task.explain}</p></div><button className="primary" onClick={()=>onNext(feedback?'correct':'incorrect')}>Дальше</button></>:<button className="primary" disabled={!ready} onClick={check}>Проверить</button>}
 </div>;
}