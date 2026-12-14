import {executeScript} from '../services/script-runtime.js';
let runtime;
self.onmessage=async ({data})=>{
 if(data.type==='init'){
  try{const {loadPyodide}=await import(/* @vite-ignore */ new URL('/pyodide/pyodide.mjs', self.location.origin).href);runtime=await loadPyodide({indexURL:'/pyodide/'});if(data.sqlite)await runtime.loadPackage('sqlite3');self.postMessage({type:'ready'});}
  catch(e){self.postMessage({type:'error',message:String(e)});}
  return;
 }
 if(data.type!=='run'||!runtime)return;
 if(data.script){try{self.postMessage({type:"result",...await executeScript(runtime,data.code,data.tests)});}catch(e){self.postMessage({type:"result",ok:false,message:"Ошибка проверки скрипта"});}return;}
 let output=[],globals;
 try{
  runtime.setStdout({batched:s=>{if(output.length<100)output.push(s.slice(0,2000));}});
  runtime.setStderr({batched:s=>{if(output.length<100)output.push(s.slice(0,2000));}});
  const inputs=String(data.input??"").split(/\r?\n/);
  runtime.setStdin({stdin:()=>inputs.length?inputs.shift():null});
  globals=runtime.toPy({});
  await runtime.runPythonAsync(data.code,{globals});
  for(const test of data.tests)await runtime.runPythonAsync(test,{globals});
  self.postMessage({type:'result',ok:true,output:output.join('\n')});
 }catch(e){self.postMessage({type:'result',ok:false,message:String(e).slice(0,4000),output:output.join('\n')});}
 finally{globals?.destroy();}
};