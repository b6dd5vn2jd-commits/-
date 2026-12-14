import {useEffect,useRef,useState} from 'react';
import {runPython} from '../services/python.js';
const examples=[
 ['Все книги','SELECT * FROM books ORDER BY id'],
 ['Фильтр','SELECT title, pages FROM books WHERE pages >= 200 ORDER BY pages DESC'],
 ['Группировка','SELECT category, COUNT(*) AS count FROM books GROUP BY category ORDER BY category'],
 ['Связи','SELECT b.title, a.name AS author FROM books b LEFT JOIN authors a ON a.id=b.author_id ORDER BY b.id']
];
const schema=`import sqlite3,json
db=sqlite3.connect(':memory:')
db.executescript("CREATE TABLE authors(id INTEGER PRIMARY KEY,name TEXT); CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT,pages INTEGER,category TEXT,author_id INTEGER REFERENCES authors(id));")
db.executemany("INSERT INTO authors VALUES(?,?)",[(1,'Ada'),(2,'Lin')])
db.executemany("INSERT INTO books VALUES(?,?,?,?,?)",[(1,'Python',320,'general',1),(2,'SQL',250,'backend',2),(3,'API',160,'backend',2),(4,'Git',100,'general',None)])
db.commit()
db.execute("PRAGMA query_only=ON")
`;
export default function SqlLab(){
 const [query,setQuery]=useState(()=>{try{return localStorage.getItem('pylearn-sql-query')||examples[0][1]}catch{return examples[0][1]}}),[result,setResult]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[status,setStatus]=useState('');
 const active=useRef(null);useEffect(()=>()=>active.current?.abort(),[]);
 function update(text){setQuery(text);try{localStorage.setItem('pylearn-sql-query',text)}catch{}}
 function stop(){active.current?.abort();active.current=null;setBusy(false);setStatus('')}
 async function execute(){
  if(active.current||!query.trim())return;
  const controller=new AbortController();active.current=controller;setBusy(true);setResult(null);setError('');
  const code=schema+'cur=db.execute('+JSON.stringify(query)+')\n'+`if cur.description is None:
    print(json.dumps({"columns":[],"truncated":False}))
else:
    rows=cur.fetchmany(41)
    print(json.dumps({"columns":[c[0][:80] for c in cur.description[:16]],"truncated":len(rows)>40 or len(cur.description)>16},ensure_ascii=False))
    for row in rows[:40]:
        print(json.dumps([None if v is None else str(v)[:80] for v in row[:16]],ensure_ascii=False))
`;
  try{
   const output=await runPython(code,[],setStatus,controller.signal);
   if(controller.signal.aborted)return;
   if(!output.ok)throw Error(output.message||'Запрос не выполнен');
   const lines=output.output.split('\n').filter(Boolean),meta=JSON.parse(lines[0]);
   setResult({...meta,rows:lines.slice(1).map(l=>JSON.parse(l))});
  }catch(e){if(!controller.signal.aborted)setError(e.message)}
  finally{if(active.current===controller){active.current=null;setBusy(false);setStatus('')}}
 }
 return <section className="page sql-page"><span className="kicker">PyLearn Academy · SQL Lab</span><h1>Работай с данными.</h1><p>Настоящий SQLite в браузере. База восстанавливается при каждом запуске; лаборатория только для чтения. Изменения данных и транзакции практикуются в уроках.</p>
 <article className="panel"><h2>Схема базы</h2><div className="schema-grid"><div><strong>authors</strong><small>id · name</small></div><div><strong>books</strong><small>id · title · pages · category · author_id</small></div></div></article>
 <article className="panel"><h2>SQL-запрос</h2><div className="sql-examples">{examples.map(([label,code])=><button key={label} disabled={busy} onClick={()=>update(code)}>{label}</button>)}</div><textarea className="sql-editor" aria-label="Редактор SQL" value={query} onChange={e=>update(e.target.value)} rows={6} maxLength={4000} spellCheck={false} autoCapitalize="off" autoCorrect="off" disabled={busy}/>
 <button className="primary" disabled={busy||!query.trim()} onClick={execute}>{busy?'Выполняется…':'Выполнить SQL →'}</button>{busy&&<button onClick={stop}>Остановить</button>}{status&&<p role="status">{status}</p>}</article>
 {error&&<article className="panel" role="alert"><h2>Ошибка запроса</h2><pre>{error}</pre></article>}
 {result&&<article className="panel"><h2>Результат</h2><p>{result.rows.length} строк{result.truncated?' · показана часть результата':''}</p>{result.columns.length>0?<div className="sql-table-wrap"><table className="sql-table"><thead><tr>{result.columns.map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{result.rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v===null?'NULL':v}</td>)}</tr>)}</tbody></table></div>:<p>Нет возвращаемых столбцов.</p>}</article>}
 </section>
}
