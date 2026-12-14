import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../dist/',import.meta.url);
async function walk(dir,prefix=''){const out=[];for(const item of await readdir(dir,{withFileTypes:true})){const name=prefix+item.name;if(item.isDirectory())out.push(...await walk(new URL(item.name+'/',dir),name+'/'));else if(item.name!=='sw.js')out.push('/'+name)}return out}
const assets=(await walk(root)).sort();
const hash=createHash('sha256');
for(const item of assets)hash.update(await readFile(new URL(item.slice(1),root)));
const sw=await readFile(new URL('sw.js',root),'utf8');
await writeFile(new URL('sw.js',root),sw.replace('__BUILD_ID__',hash.digest('hex').slice(0,16)).replace('/*__PRECACHE__*/[]',JSON.stringify(assets)));
