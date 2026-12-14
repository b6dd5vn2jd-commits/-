import {useState} from 'react';
import TaskRenderer from '../tasks/TaskRenderer.jsx';
import {dueReviews} from '../services/progress.js';
export default function Review({progress,onReview}){
 const [active,setActive]=useState(null),[busy,setBusy]=useState(false);
 const due=dueReviews(progress);
 async function finish(status){if(busy)return;setBusy(true);try{if(await onReview(active.key,status))setActive(null);}finally{setBusy(false);}}
 return <section className="page"><h1>Повторение</h1>{active?<><button disabled={busy} onClick={()=>setActive(null)}>Назад</button><TaskRenderer key={active.key} task={active.task} onNext={finish}/></>:<><article className="panel"><h2>{due.length?'Готово к повторению: '+due.length:'Сегодня повторений нет'}</h2><p>Всего в очереди: {Object.keys(progress.reviews).length}</p><p>Интервалы: 1, 3, 7 и 14 дней.</p>{due.length>0&&<button className="primary" onClick={()=>setActive(due[0])}>Начать повторение</button>}</article></>}</section>;
}