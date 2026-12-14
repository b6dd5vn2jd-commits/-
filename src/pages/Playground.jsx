import {useState,useRef,useEffect} from 'react';
import CodeEditor from '../components/CodeEditor.jsx';
import {runPython} from '../services/python.js';
import {readDraft,writeDraft} from '../services/drafts.js';
const samples={
 'Цикл for':'for i in range(3):\n    print(i)',
 'Функция':'def greet(name):\n    return f"Привет, {name}!"\n\nprint(greet("Python"))',
 'Ввод данных':'name = input("Имя: ")\nprint(f"Привет, {name}!")',
 'Асинхронность':'import asyncio\n\nasync def double(x):\n    await asyncio.sleep(0)\n    return x * 2\n\nprint(await double(5))'
};
export default function Playground({onNavigate}){
 const [saved]=useState(()=>readDraft('lab')??{}),[code,setCode]=useState(saved.code??samples['Цикл for']),[input,setInput]=useState(saved.input??''),[result,setResult]=useState(null),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
 const active=useRef(null);
 useEffect(()=>()=>active.current?.abort(),[]);
 useEffect(()=>{writeDraft('lab',{code,input})},[code,input]);
 async function run(){
  if(active.current)return;const c=new AbortController();active.current=c;setBusy(true);setResult(null);
  try{const data=await runPython(code,[],setStatus,c.signal,input);if(!c.signal.aborted)setResult(data)}
  catch(e){if(!c.signal.aborted)setResult({ok:false,message:e.message})}
  finally{active.current=null;setBusy(false);setStatus('')}
 }
 return <section className="page"><span className="kicker">Python Lab</span><h1>Песочница</h1><p>Экспериментируй с настоящим Python. Код сохраняется на этом устройстве, каждый запуск начинается с чистого окружения.</p>
 <article className="panel"><h2>SQL Lab</h2><p>Практикуй запросы к настоящей SQLite-базе.</p><button onClick={()=>onNavigate("sql")}>Открыть SQL Lab →</button></article><div className="panel"><div className="lab-toolbar"><h2>Редактор</h2><select aria-label="Примеры кода" value="" disabled={busy} onChange={e=>{if(e.target.value&&(!code.trim()||Object.values(samples).includes(code)||window.confirm('Заменить текущий код примером?')))setCode(samples[e.target.value])}}><option value="">Примеры…</option>{Object.keys(samples).map(k=><option key={k}>{k}</option>)}</select><button disabled={busy} onClick={()=>{if(window.confirm('Очистить редактор?'))setCode('')}}>Очистить</button></div>
 <CodeEditor value={code} onChange={setCode} disabled={busy}/>
 <label className="lab-input"><small>Входные данные для input() — по одному значению на строку</small><textarea rows={2} value={input} disabled={busy} onChange={e=>setInput(e.target.value)} placeholder="Например, Глеб"/></label>
 <div className="lab-actions"><button className="primary" disabled={busy||!code.trim()} onClick={run}>{busy?'Выполняется…':'▶ Запустить код'}</button><button onClick={()=>{active.current?.abort();setResult({ok:false,message:'Выполнение остановлено'})}} disabled={!busy}>Стоп</button></div></div>
 {status&&<p role="status">{status}</p>}<article className="panel"><div className="section-heading"><h2>Терминал</h2><small>{result?result.ok?'Выполнено':'Остановлено / ошибка':'Готов'}</small></div><pre className="python-output" aria-live="polite">{result?[result.output,result.message].filter(Boolean).join('\n')||'Выполнено без вывода.':'Ожидание запуска…'}</pre></article><small>Лимит выполнения — 5 секунд после загрузки интерпретатора. Ввод задаётся заранее.</small></section>
}
