import {useMemo,useState} from 'react';
import {streak,dueReviews} from '../services/progress.js';
import {getAllLessons} from '../services/content.js';
import MetricIcon from '../components/MetricIcon.jsx';

const stageMarks=['01','02','03','04','05'];
export default function Home({content,onOpenLesson,progress,onNavigate}){
 const [query,setQuery]=useState(''),[filter,setFilter]=useState('all'),[opened,setOpened]=useState({});
 const all=getAllLessons(content),completed=new Set(progress.completed),done=all.filter(x=>completed.has(x.id)).length;
 const next=all.find(x=>!completed.has(x.id))??all[0], nextStage=content.levels.find(l=>l.modules.some(m=>m.lessons.some(x=>x.id===next?.id)));
 const percent=all.length?Math.round(done/all.length*100):0, due=dueReviews(progress).length;
 const q=query.trim().toLocaleLowerCase('ru');
 const levels=useMemo(()=>content.levels.map(l=>({...l,modules:l.modules.map(m=>({...m,visible:m.lessons.filter(x=>(filter==='all'||(filter==='todo'?!completed.has(x.id):completed.has(x.id)))&&(!q||[x.title,m.title,l.title].join(' ').toLocaleLowerCase('ru').includes(q)))})).filter(m=>m.visible.length)})).filter(l=>l.modules.length),[content,q,filter,progress.completed]);
 const count=levels.reduce((n,l)=>n+l.modules.reduce((k,m)=>k+m.visible.length,0),0);
 return <section className="dashboard">
  <header className="topline"><div className="mobile-brand"><span className="brand-mark">Py<span>.</span></span> PyLearn</div><div className="topline-label">Мой курс</div><button className="quiet theme-shortcut" onClick={()=>onNavigate('settings')} aria-label="Настройки">⚙</button></header>
  <div className="welcome"><div><div className="kicker">Путь Python-разработчика</div><h1>Учись. Пиши. Создавай.</h1><p>От первых строк кода до архитектуры приложений.</p></div><div className="level-pill"><span className="live-dot"/> {content.levels.length} этапов · {all.length} урока</div></div>
  <div className="dashboard-grid">
   <article className="hero">
    <div className="hero-copy"><span className="hero-label"><span className="live-dot"/> {done===all.length?'Повторение':'Следующий урок'} · Этап {nextStage?.id}</span><h2>{next?.title??'Начни обучение'}</h2><p>{nextStage?.title} — продолжай с того места, где остановился.</p><button className="primary" disabled={!next} onClick={()=>onOpenLesson(next)}> {done===all.length?'Повторить урок':'Продолжить обучение'} <span aria-hidden="true">→</span></button></div>
    <div className="hero-code" aria-hidden="true"><div className="window-dots"><i/><i/><i/><span>journey.py</span></div><div className="code-lines"><span className="code-comment"># Шаг за шагом</span><span><b>def</b> <em>learn</em>(skill):</span><span> &nbsp; improve(skill)</span><span> &nbsp; <b>return</b> skill</span><span className="code-comment"># Keep building.</span></div><div className="terminal-line">» Python ready<span className="cursor"/></div></div>
   </article>
   <article className="panel overall"><div className="section-heading"><h2>Прогресс курса</h2><span className="muted">{done}/{all.length}</span></div><div className="ring" style={{'--percent':percent+'%'}}><div><strong>{percent}%</strong><small>пройдено</small></div></div><progress aria-label="Общий прогресс" value={done} max={all.length||1}/><p>{done===all.length?'Все уроки завершены!':`Осталось ${all.length-done} уроков`}</p></article>
   <div className="stat-grid"><article className="stat"><span className="stat-icon xp"><MetricIcon name="xp"/></span><div><small>Опыт</small><strong>{progress.xp} <em>XP</em></strong></div></article><article className="stat"><span className="stat-icon flame"><MetricIcon name="streak"/></span><div><small>Серия дней</small><strong>{streak(progress)}</strong></div></article><button className="stat stat-link" onClick={()=>onNavigate('review')}><span className="stat-icon review-icon">↻</span><div><small>Повторить</small><strong>{due}</strong></div><span className="stat-arrow">→</span></button></div>
  </div>
  <div className="section-heading roadmap-heading"><div><h2>Программа обучения</h2><p>Выбирай урок или двигайся по порядку.</p></div><span className="muted">{all.length} урока</span></div>
  <div className="course-toolbar"><label className="search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Поиск по курсу" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Найти тему или урок…"/></label><div className="filters" aria-label="Фильтр уроков">{[['all','Все'],['todo','Не пройдены'],['done','Пройдены']].map(([id,label])=><button key={id} className={filter===id?'selected':''} onClick={()=>setFilter(id)} aria-pressed={filter===id}>{label}</button>)}</div></div>
  {(q||filter!=='all')&&<p className="search-result">Найдено: {count}</p>}
  <div className="roadmap">{levels.map((l)=>{
   const stageLessons=content.levels.find(x=>x.id===l.id).modules.flatMap(m=>m.lessons),n=stageLessons.filter(x=>completed.has(x.id)).length;
   const isOpen=!!q||filter!=='all'||(opened[l.id]??l.id===nextStage?.id);
   return <article className={`stage stage-${l.id} ${isOpen?'expanded':''}`} key={l.id}><button className="stage-header" aria-expanded={isOpen} onClick={()=>setOpened(s=>({...s,[l.id]:!isOpen}))}><span className="stage-number">{stageMarks[Number(l.id)-1]??l.id}</span><span className="stage-title"><strong>{l.title}</strong><small>{l.description}</small></span><span className="stage-progress"><span>{n}/{stageLessons.length}</span><progress aria-label={l.title} value={n} max={stageLessons.length}/></span><span className="chevron">{isOpen?'−':'+'}</span></button>
    {isOpen&&<div className="stage-body">{l.modules.map(m=><details className="module" key={m.id} open={!!q||filter!=='all'||m.visible.some(x=>x.id===next?.id)||undefined}><summary>{m.title}<small>{m.visible.length} уроков</small></summary>{m.visible.map(x=><button key={x.id} className={`lesson-row ${completed.has(x.id)?'done':''} ${x.id===next?.id?'next':''}`} onClick={()=>onOpenLesson(x)}><span className="lesson-icon">{completed.has(x.id)?'✓':x.id===next?.id?'▶':'·'}</span><span className="lesson-title">{x.title}</span><span className="lesson-status">{completed.has(x.id)?'Пройден':x.id===next?.id?'Продолжить':'Открыть'}</span><span aria-hidden="true">›</span></button>)}</details>)}</div>}
   </article>})}</div>
  {!count&&<div className="panel empty"><h3>Уроки не найдены</h3><p>Измени запрос или фильтр.</p><button onClick={()=>{setQuery('');setFilter('all')}}>Показать все уроки</button></div>}
  <footer className="course-sources">Программа опирается на <i>Fluent Python</i> (Л. Рамальо) и <i>Паттерны разработки на Python</i> (Г. Персиваль, Б. Грегори). Примеры и задания адаптированы для PyLearn.</footer>
 </section>
}
