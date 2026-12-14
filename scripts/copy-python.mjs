import {mkdir,copyFile,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const dest=new URL('../public/pyodide/',import.meta.url),src=new URL('../node_modules/pyodide/',import.meta.url);
await mkdir(dest,{recursive:true});
for(const name of ['pyodide.mjs','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json'])await copyFile(new URL(name,src),new URL(name,dest));
const lock=JSON.parse(await readFile(new URL('pyodide-lock.json',src),'utf8')),seen=new Set();
const digest=b=>createHash('sha256').update(b).digest('hex');
async function includePackage(name){
 if(seen.has(name))return;seen.add(name);
 const p=lock.packages[name];if(!p)throw Error('Missing Pyodide package '+name);
 for(const dep of p.depends||[])await includePackage(dep);
 const file=p.file_name;if(!/^[a-zA-Z0-9_.-]+$/.test(file))throw Error('Unexpected package filename '+file);
 const target=new URL(file,dest);let bytes;
 try{bytes=await readFile(target)}catch{}
 if(!bytes||digest(bytes)!==p.sha256){try{bytes=await readFile(new URL(file,src))}catch{const res=await fetch('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'+file,{signal:AbortSignal.timeout(60000)});if(!res.ok)throw Error('Download failed: '+file+' '+res.status);bytes=Buffer.from(await res.arrayBuffer())}}
 if(digest(bytes)!==p.sha256)throw Error('Integrity mismatch: '+file);
 await writeFile(target,bytes);
 await writeFile(new URL(file,src),bytes);
}
await includePackage('sqlite3');
