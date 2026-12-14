import Playground from './pages/Playground.jsx';
import {useEffect,useState,useRef} from 'react';
import BottomNav from './components/BottomNav.jsx';
import Home from './pages/Home.jsx';
import Lesson from './pages/Lesson.jsx';
import Result from './pages/Result.jsx';
import Review from './pages/Review.jsx';
import Settings from './pages/Settings.jsx';
import {loadContentIndex,loadLesson,getAllLessons} from './services/content.js';
import {readState,writeState} from './services/db.js';
import {emptyProgress,finishLesson,finishReview} from './services/progress.js';
export default function App(){
 const [page,setPage]=useState('home'),[content,setContent]=useState(null),[lesson,setLesson]=useState(null),[results,setResults]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState(false),[online,setOnline]=useState(navigator.onLine),[progress,setProgress]=useState(null);
 const current=useRef(null),saving=useRef(false);
 async function init(){setError('');try{const [data,saved]=await Promise.all([loadContentIndex(),readState()]);const state=saved??emptyProgress();current.current=state;setProgress(state);setContent(data);}catch(e){setError(e.message);}}
 useEffect(()=>{init();},[]);
 useEffect(()=>{if(progress)document.documentElement.dataset.theme=progress.theme;},[progress?.theme]);
 useEffect(()=>{const update=()=>setOnline(navigator.onLine);window.addEventListener('online',update);window.addEventListener('offline',update);return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
 async function save(transform){if(saving.current)return false;saving.current=true;setError('');try{const next=transform(current.current);await writeState(next);current.current=next;setProgress(next);return true;}catch(e){setError('Не удалось сохранить: '+e.message);return false;}finally{saving.current=false;}}
 function navigate(p){setPage(p);setError('');window.scrollTo(0,0);}
 async function open(item){if(busy)return;setBusy(true);setError('');try{setLesson(await loadLesson(item.file));navigate('lesson');}catch(e){setError(e.message);}finally{setBusy(false);}}
 async function complete(items){if(await save(s=>finishLesson(s,lesson,items))){setResults(items);navigate('result');}}
 function next(){const all=getAllLessons(content);const item=all[all.findIndex(x=>x.id===lesson.id)+1];if(item)open(item);else navigate('home');}
 const nav=['home','review','lab','settings'].includes(page);
 return <div className="app">{!online&&<aside>Офлайн-режим</aside>}<main className={nav?'with-nav':''}>{error&&<div className="toast" role="alert">{error}<button aria-label="Закрыть уведомление" onClick={()=>setError('')}>×</button></div>}{busy&&<p>Загрузка урока…</p>}{!content||!progress?(error?<button onClick={init}>Повторить</button>:<p>Загрузка…</p>):<>{page==='home'&&<Home content={content} progress={progress} onOpenLesson={open}/>}{page==='lesson'&&<Lesson key={lesson.id} lesson={lesson} onBack={()=>navigate('home')} onFinish={complete}/>}{page==='result'&&<Result results={results} lesson={lesson} onNext={next}/>}{page==='review'&&<Review progress={progress} onReview={(key,status)=>save(s=>finishReview(s,key,status))}/>}{page==='lab'&&<Playground/>}{page==='settings'&&<Settings theme={progress.theme} onThemeChange={theme=>save(s=>({...s,theme}))} onReset={()=>save(s=>({...emptyProgress(),theme:s.theme}))}/>}</>}</main>{nav&&<BottomNav currentPage={page} onNavigate={navigate}/>}</div>;
}