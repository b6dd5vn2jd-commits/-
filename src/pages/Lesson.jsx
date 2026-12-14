import {durationLabel} from '../content/academy.js';
import StudyGuide from '../components/StudyGuide.jsx';
import {useState,useEffect,useRef} from 'react';
import TraceDemo from '../components/TraceDemo.jsx';
import TaskRenderer from '../tasks/TaskRenderer.jsx';
import {readDraft,writeDraft} from '../services/drafts.js';
export default function Lesson({lesson,onBack,onFinish}){
 const total=lesson.tasks.length;
 const [draft]=useState(()=>{const d=readDraft(lesson.id);return d&&d.index>=-1&&d.index<total&&Array.isArray(d.results)&&d.results.length===Math.max(0,d.index)?d:null});
 const [index,setIndex]=useState(draft?.index??-1),[results,setResults]=useState(draft?.results??[]),[exit,setExit]=useState(false),[saving,setSaving]=useState(false);
 const taskDraft=useRef(draft?.task??null),active=useRef(false);
 useEffect(()=>{writeDraft(lesson.id,{index,results,task:taskDraft.current})},[index,results,lesson.id]);
 async function finish(items){if(active.current)return;active.current=true;setSaving(true);try{await onFinish(items)}finally{active.current=false;setSaving(false)}}
 async function advance(status){if(active.current)return;const next=[...results,{taskIndex:index,status}];if(index+1>=total){await finish(next)}else{taskDraft.current=null;setResults(next);setIndex(index+1);window.scrollTo(0,0)}}
 function persistTask(value){taskDraft.current=value;writeDraft(lesson.id,{index,results,task:value})}
 return <section className="page lesson-page">
  <header className="lesson-top"><button className="quiet" onClick={()=>setExit(true)} aria-label="Закрыть урок">← К курсу</button><progress aria-label="Прогресс урока" value={results.length} max={total||1}/><small>{index<0?'Теория':(index+1)+'/'+total}</small></header>
  <div className="lesson-banner"><span className="kicker">{index<0?'Урок':'Практика'}</span><h1>{lesson.title}</h1>{lesson.minutes&&<small>План: {durationLabel(lesson.minutes)}{lesson.local?' · локальный Python':lesson.project?' · мастерская':''}</small>}{lesson.source&&<small>{lesson.source}</small>}</div>
  {index<0?<>{lesson.study&&<StudyGuide study={lesson.study}/>}<article className="panel theory"><h2>{lesson.study?'Основные понятия':'Теория'}</h2><p>{lesson.theory}</p><h3>Пример</h3><pre>{lesson.example}</pre></article>{lesson.lecture?.map((part,i)=><article className="panel lecture" key={i}><h2>{part.title}</h2><p>{part.text}</p>{part.code&&<pre>{part.code}</pre>}{part.note&&<aside className="lecture-note">{part.note}</aside>}</article>)}{lesson.local&&<article className="panel"><h2>Локальный Book API</h2><p>Скачай исходники сервиса и тесты. Запуск FastAPI требует отдельного Python-окружения на компьютере; браузер проверяет только независимую Python-логику.</p><a className="download-link" href="/projects/book-api.zip" download>Скачать Book API ↓</a><a href="https://fastapi.tiangolo.com/" target="_blank" rel="noreferrer">Официальная документация FastAPI</a></article>}{lesson.id==='1.1-loops'&&<TraceDemo/>}{lesson.id.startsWith('project-')&&<article className="panel"><h2>Полный проект BookFlow</h2><p>Скачай пример с разделением на модули, адаптерами SQLite и памяти, CLI и тестами. Его можно запустить локально на Python 3.11+ и продолжить самостоятельно.</p><a className="download-link" href="/projects/bookflow.zip" download>Скачать исходники и тесты ↓</a></article>}<button className="primary" disabled={saving} onClick={()=>total?setIndex(0):finish([])}>Начать практику · {total} заданий →</button></>:<TaskRenderer key={index} task={lesson.tasks[index]} onNext={advance} initialDraft={taskDraft.current} onDraft={persistTask} busy={saving}/>}
  {exit&&<div className="modal-backdrop" onClick={()=>setExit(false)}><div className="modal-sheet" role="dialog" aria-modal="true" aria-label="Выйти из урока" onClick={e=>e.stopPropagation()}><h2>Вернуться к курсу?</h2><p>Текущий шаг и ответ будут сохранены на этом устройстве.</p><button className="primary" autoFocus onClick={()=>setExit(false)}>Продолжить урок</button><button onClick={onBack}>К программе</button></div></div>}
 </section>
}
