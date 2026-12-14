import {useEffect,useRef,useState} from 'react';
import {runPython} from '../services/python.js';
import {readingFor} from '../content/foundations.js';
export default function StudyGuide({study}){
 const [revealed,setRevealed]=useState(false),[prediction,setPrediction]=useState(''),[run,setRun]=useState(null),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
 const active=useRef(null);
 useEffect(()=>()=>active.current?.abort(),[]);
 async function execute(){
  if(active.current)return;
  const controller=new AbortController();active.current=controller;setBusy(true);setRun(null);
  try{const result=await runPython(study.example,[],setStatus,controller.signal);if(!controller.signal.aborted)setRun(result)}
  catch(e){if(!controller.signal.aborted)setRun({ok:false,message:e.message})}
  finally{if(!controller.signal.aborted){active.current=null;setBusy(false);setStatus('')}}
 }
 return <div className="study-guide">
  <article className="study-goal panel"><span className="study-step">01 / Результат</span><h2>{study.goal}</h2><p>К концу урока ты сможешь применить этот навык в самостоятельной задаче.</p></article>
  <article className="panel study-explanation"><span className="study-step">02 / Понимание</span><h2>Как это работает</h2><p>{study.explanation}</p></article>
  <article className="panel study-example"><span className="study-step">03 / Эксперимент</span><h2>Предскажи результат</h2><p>Прочитай код, попробуй определить вывод, затем проверь свою гипотезу.</p><div className="sample-shell"><div className="sample-header"><span>● ● ●</span><small>example.py</small></div><pre>{study.example}</pre></div>
   <label className="prediction"><span>Твой прогноз (необязательно)</span><textarea rows={2} value={prediction} onChange={e=>setPrediction(e.target.value)} placeholder="Что появится в терминале?" spellCheck={false}/></label>
   <div className="study-actions"><button onClick={()=>setRevealed(v=>!v)}>{revealed?'Скрыть ответ':'Показать ожидаемый вывод'}</button><button className="primary" onClick={execute} disabled={busy}>{busy?'Выполняется…':'Запустить пример →'}</button></div>
   {revealed&&<div className="study-output"><small>Ожидаемый вывод</small><pre>{study.output}</pre>{prediction.trim()&&<p>{prediction.trim()===study.output.trim()?'Совпадает с ожидаемым выводом.':'Сравни строки и проследи каждую операцию.'}</p>}</div>}
   {status&&<p role="status">{status}</p>}{run&&<div className="study-output" role="status"><small>{run.ok?'Результат Python':'Ошибка исполнения'}</small><pre>{[run.output,run.message].filter(Boolean).join('\n')||'Без вывода'}</pre></div>}
  </article>
  <article className="panel study-warning"><span className="study-step">04 / Внимание</span><h2>Типичная ошибка</h2><p>{study.mistake}</p></article>
  <article className="panel study-reading"><span className="study-step">05 / Самостоятельная работа</span><h2>Закрепление</h2><p>{study.practice.prompt}</p><p>В конце практики тебя ждёт это задание с автоматической проверкой. Заготовка функции уже есть: дополни её тело.</p><div className="reading-ref"><strong>{study.chapter?'Рекомендуемое чтение':'Дополнение к учебнику'}</strong><small>{readingFor(study)}</small></div></article>
 </div>
}
