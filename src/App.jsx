import {useEffect,useState,useRef,lazy,Suspense} from 'react';
import BottomNav from './components/BottomNav.jsx';
import Home from './pages/Home.jsx';

import Result from './pages/Result.jsx';

import Settings from './pages/Settings.jsx';

import {loadContentIndex,loadLesson,getAllLessons} from './services/content.js';
import {readState,writeState} from './services/db.js';
import {emptyProgress,finishLesson,finishReview,dueReviews} from './services/progress.js';
import {clearAllDrafts,clearDraft} from './services/drafts.js';

const Lesson=lazy(()=>import('./pages/Lesson.jsx'));
const Review=lazy(()=>import('./pages/Review.jsx'));
const Projects=lazy(()=>import('./pages/Projects.jsx'));
const Skills=lazy(()=>import('./pages/Skills.jsx'));
const SqlLab=lazy(()=>import('./pages/SqlLab.jsx'));
const Playground=lazy(()=>import('./pages/Playground.jsx'));
export default function App(){
 const [page,setPage]=useState('home'),[content,setContent]=useState(null),[lesson,setLesson]=useState(null),[results,setResults]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState(false),[online,setOnline]=useState(navigator.onLine),[progress,setProgress]=useState(null);
 const current=useRef(null),queue=useRef(Promise.resolve()),opening=useRef(false),finishing=useRef(false);
 async function init(){setError('');try{const [data,saved]=await Promise.all([loadContentIndex(),readState()]);const state={...emptyProgress(),...saved};current.current=state;setProgress(state);setContent(data)}catch(e){setError(e.message)}}
 useEffect(()=>{init()},[]);
 useEffect(()=>{if(progress)document.documentElement.dataset.theme=progress.theme},[progress?.theme]);
 useEffect(()=>{const update=()=>setOnline(navigator.onLine);window.addEventListener('online',update);window.addEventListener('offline',update);return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
 function save(transform){
  const pending=queue.current.then(async()=>{try{const next=transform(current.current);await writeState(next);current.current=next;setProgress(next);return true}catch(e){setError('Не удалось сохранить: '+e.message);return false}});
  queue.current=pending.catch(()=>{});return pending;
 }
 function navigate(p){setPage(p);setError('');window.scrollTo(0,0)}
 async function open(item){if(!item||opening.current)return;opening.current=true;setBusy(true);setError('');try{setLesson({...await loadLesson(item.file),minutes:item.minutes});navigate('lesson')}catch(e){setError(e.message)}finally{opening.current=false;setBusy(false)}}
 async function complete(items){if(finishing.current)return false;finishing.current=true;try{if(await save(s=>finishLesson(s,lesson,items))){clearDraft(lesson.id);setResults(items);navigate('result');return true}return false}finally{finishing.current=false}}
 function next(){const all=getAllLessons(content);const item=all[all.findIndex(x=>x.id===lesson.id)+1];if(item)open(item);else navigate('home')}
 async function reset(){if(await save(s=>({...emptyProgress(),theme:s.theme}))){clearAllDrafts();return true}return false}
 const nav=!!content&&!!progress;
 return <div className="app">{nav&&<BottomNav currentPage={['lesson','result','skills'].includes(page)?'home':page==='sql'?'lab':page} onNavigate={p=>{if(!busy)navigate(p)}} reviewCount={dueReviews(progress).length}/>}<main className={nav?'with-nav':''}>
  {!online&&<aside className="offline-banner">Офлайн-режим · доступ к сохранённым урокам</aside>}
  {error&&<div className="toast" role="alert">{error}<button aria-label="Закрыть уведомление" onClick={()=>setError('')}>×</button></div>}{busy&&<div className="loading-bar" role="status">Загрузка урока…</div>}
  <Suspense fallback={<p role="status">Загрузка экрана…</p>}>{!content||!progress?(error?<button onClick={init}>Повторить загрузку</button>:<p role="status">Загрузка PyLearn…</p>):<>
   {page==='home'&&<Home content={content} progress={progress} onOpenLesson={open} onNavigate={navigate}/>}
   {page==='lesson'&&<Lesson key={lesson.id} lesson={lesson} onBack={()=>navigate('home')} onFinish={complete}/>}
   {page==='result'&&<Result results={results} lesson={lesson} onNext={next} onHome={()=>navigate('home')}/>}
   {page==='review'&&<Review progress={progress} onReview={(key,status)=>save(s=>finishReview(s,key,status))}/>}
   {page==='lab'&&<Playground onNavigate={navigate}/>}
   {page==='projects'&&<Projects content={content} progress={progress} onOpenLesson={open}/>}
   {page==='skills'&&<Skills content={content} progress={progress} onOpenLesson={open}/>}
   {page==='sql'&&<SqlLab/>}
   {page==='settings'&&<Settings progress={progress} theme={progress.theme} onThemeChange={theme=>save(s=>({...s,theme}))} onReset={reset}/>}
  </>}</Suspense>
 </main></div>
}
