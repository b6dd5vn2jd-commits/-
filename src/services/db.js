let opening;
function db(){return opening??=new Promise((resolve,reject)=>{const r=indexedDB.open('pylearn',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>{opening=null;reject(r.error)};});}
export async function readState(){const d=await db();return new Promise((resolve,reject)=>{const r=d.transaction('state').objectStore('state').get('progress');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
export async function writeState(value){const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction('state','readwrite');tx.objectStore('state').put(value,'progress');tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
