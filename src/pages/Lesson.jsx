import {useState} from 'react';
import TaskRenderer from '../tasks/TaskRenderer.jsx';
export default function Lesson({lesson,onBack,onFinish}){
 const [index,setIndex]=useState(-1),[results,setResults]=useState([]);
 const total=lesson.tasks.length;
 function advance(status){
 const next=[...results,{taskIndex:index,status}];
 setResults(next);
 if(index+1>=total)onFinish(next);else setIndex(index+1);
 }
 return <section className="page"><header className="home-header"><button onClick={onBack} aria-label="Закрыть урок">×</button><progress aria-label="Прогресс урока" value={results.length} max={total||1}/><small>{index<0?'Теория':(index+1)+'/'+total}</small></header>
 {index<0?<><small>МОДУЛЬ {lesson.module}</small><h1>{lesson.title}</h1><article className="panel"><h2>Теория</h2><p>{lesson.theory}</p></article><article className="panel"><h2>Пример</h2><pre>{lesson.example}</pre></article>{lesson.lecture?.map((part,i)=><article className="panel lecture" key={i}><small className="eyebrow">Лекция · {i+1}</small><h2>{part.title}</h2><p>{part.text}</p>{part.code&&<pre>{part.code}</pre>}{part.note&&<aside className="lecture-note">{part.note}</aside>}</article>)}<button className="primary" onClick={()=>total?setIndex(0):onFinish([])}>Начать практику</button></>:<TaskRenderer key={index} task={lesson.tasks[index]} onNext={advance}/>}
 </section>;
}