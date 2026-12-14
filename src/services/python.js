// Инициализация не входит в лимит выполнения кода.
export function runPython(code,tests=[],onStatus=()=>{},signal,input="",script=false){
 return new Promise((resolve,reject)=>{
  if(signal?.aborted){reject(new Error('Выполнение отменено'));return;}
  const worker=new Worker(new URL('../workers/python.worker.js',import.meta.url),{type:'module'});
  let timer,finished=false;
  function finish(error,result){if(finished)return;finished=true;clearTimeout(timer);worker.terminate();signal?.removeEventListener('abort',abort);error?reject(error):resolve(result);}
  function abort(){finish(new Error('Выполнение отменено'));}
  signal?.addEventListener('abort',abort,{once:true});
  timer=setTimeout(()=>finish(new Error('Не удалось загрузить Python за 120 секунд')),120000);
  worker.onerror=e=>finish(new Error(e.message||'Ошибка Python Worker'));
  worker.onmessage=({data})=>{
   if(data.type==='ready'){clearTimeout(timer);onStatus('Выполнение…');timer=setTimeout(()=>finish(null,{ok:false,message:'Превышен лимит выполнения: 5 секунд.',output:''}),5000);worker.postMessage({type:'run',code,tests,input,script});}
   else if(data.type==='result')finish(null,data);
   else if(data.type==='error')finish(new Error(data.message));
  };
  onStatus('Загрузка Python…');worker.postMessage({type:'init',sqlite:/\bsqlite3\b/.test([code,...tests].join('\n'))});
 });
}