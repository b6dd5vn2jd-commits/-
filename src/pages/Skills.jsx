import {getAllLessons} from '../services/content.js';
import {plannedHours,estimate} from '../content/academy.js';
export default function Skills({content,progress,onOpenLesson}){
 const done=new Set(progress.completed),all=getAllLessons(content),completed=all.filter(l=>done.has(l.id));
 return <section className="page"><span className="kicker">Academy · Progress</span><h1>Карта обучения</h1><p>Завершённые уроки и плановая длительность. Это не экзаменационная оценка и не фактически затраченное время.</p><article className="panel"><h2>{completed.length} из {all.length} уроков</h2><progress value={completed.length} max={all.length||1}/><p>Плановый объём завершённых уроков: {estimate(plannedHours(completed))} из {estimate(plannedHours(all))} ч.</p></article>
 {content.levels.map((stage,i)=>{const items=stage.modules.flatMap(m=>m.lessons),n=items.filter(l=>done.has(l.id)).length,next=items.find(l=>!done.has(l.id));return <article className="panel skill-card" key={stage.id}><div className="section-heading"><span className="study-step">Этап {i+1}</span><small>{stage.plannedHours} ч · план</small></div><h2>{stage.title}</h2><progress value={n} max={items.length}/><p>{n} / {items.length} уроков</p>{next&&<button onClick={()=>onOpenLesson(next)}>Продолжить · {next.title} →</button>}</article>})}</section>
}
