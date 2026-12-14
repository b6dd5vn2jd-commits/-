import {useEffect,useState} from 'react';
import BottomNav from './components/BottomNav.jsx';
import Home from './pages/Home.jsx';
import Lesson from './pages/Lesson.jsx';
import Result from './pages/Result.jsx';
import Review from './pages/Review.jsx';
import Settings from './pages/Settings.jsx';
import {loadContentIndex,loadLesson} from './services/content.js';
export default function App(){
 const [page,setPage]=useState('home'),[content,setContent]=useState(null),[lesson,setLesson]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[online,setOnline]=useState(navigator.onLine);
 const [results,setResults]=useState([]);
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('pylearn-theme')||'light'}catch{return 'light'}});
 function init(){setError('');loadContentIndex().then(setContent).catch(e=>setError(e.message));}
 useEffect(init,[]);
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('pylearn-theme',theme)}catch{}},[theme]);
 useEffect(()=>{const update=()=>setOnline(navigator.onLine);window.addEventListener('online',update);window.addEventListener('offline',update);return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
 function navigate(p){setPage(p);setError('');window.scrollTo(0,0)}
 async function open(item){if(busy)return;setBusy(true);setError('');try{setLesson(await loadLesson(item.file));navigate('lesson')}catch(e){setError(e.message)}finally{setBusy(false)}}
 const nav=['home','review','settings'].includes(page);
 return <div className="app">{!online&&<aside>Офлайн-режим</aside>}<main className={nav?'with-nav':''}>{error&&<p role="alert">{error}</p>}{busy&&<p>Загрузка урока…</p>}{!content?(error?<button onClick={init}>Повторить</button>:<p>Загрузка…</p>):<>{page==='home'&&<Home content={content} onOpenLesson={open}/>}{page==='lesson'&&<Lesson lesson={lesson} onBack={()=>navigate('home')} onFinish={items=>{setResults(items);navigate('result')}}/>}{page==='result'&&<Result results={results} lesson={lesson} onNext={()=>navigate('home')}/>}{page==='review'&&<Review/>}{page==='settings'&&<Settings theme={theme} onThemeChange={setTheme}/>}</>}</main>{nav&&<BottomNav currentPage={page} onNavigate={navigate}/>}</div>
}