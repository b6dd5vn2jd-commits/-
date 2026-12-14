import {mkdir,copyFile} from 'node:fs/promises';
const dest=new URL('../public/pyodide/',import.meta.url);
await mkdir(dest,{recursive:true});
for(const name of ['pyodide.mjs','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json'])await copyFile(new URL('../node_modules/pyodide/'+name,import.meta.url),new URL(name,dest));
