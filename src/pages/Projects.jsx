import {useState} from 'react';
import {getAllLessons} from '../services/content.js';
import {durationLabel} from '../content/academy.js';
export default function Projects({content,progress,onOpenLesson}){
 const all=getAllLessons(content).filter(l=>l.project),done=new Set(progress.completed);
 const [q,setQ]=useState(''),[only,setOnly]=useState(false);
 const visible=all.filter(l=>(!only||!done.has(l.id))&&l.title.toLocaleLowerCase('ru').includes(q.toLocaleLowerCase('ru').trim()));
 return <section className="page academy-projects"><span className="kicker">PyLearn Academy · Workshop</span><h1>Создавай свои проекты.</h1><p>30 самостоятельных мини-проектов: от первого рабочего скрипта до моделирования. Автотест проверяет ядро; интерфейс и расширения ты создаёшь самостоятельно.</p>
 <article className="panel project-hero"><h2>Твоя мастерская</h2><strong>{all.filter(l=>done.has(l.id)).length} / {all.length}</strong><progress value={all.filter(l=>done.has(l.id)).length} max={all.length||1}/><p>Завершённые уроки проекта, не оценка готовности портфолио.</p></article>
 <div className="course-toolbar"><label className="search"><input type="search" aria-label="Поиск проектов" placeholder="Найти проект…" value={q} onChange={e=>setQ(e.target.value)}/></label><button aria-pressed={only} onClick={()=>setOnly(x=>!x)}>{only?'Показать все':'Только непройденные'}</button></div>
 <div className="project-grid">{visible.map((l,i)=><button className="project-tile" key={l.id} onClick={()=>onOpenLesson(l)}><span className="project-tile-number">{String(all.indexOf(l)+1).padStart(2,'0')}</span><strong>{l.title}</strong><small>{durationLabel(l.minutes)} · {done.has(l.id)?'Урок завершён':'Начать проект'}</small><span aria-hidden="true">→</span></button>)}</div>
 {!visible.length&&<p>По запросу проектов нет.</p>}
 <article className="panel"><h2>Два больших проекта</h2><p>Book API — локальный FastAPI-сервис с SQLite и тестами. BookFlow — архитектурный проект с Repository и Unit of Work.</p><a className="download-link" href="/projects/book-api.zip" download>Скачать Book API ↓</a><a className="download-link" href="/projects/bookflow.zip" download>Скачать BookFlow ↓</a></article></section>
}
