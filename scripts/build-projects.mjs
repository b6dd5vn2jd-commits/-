import {readFile,readdir,writeFile} from 'node:fs/promises';
const root=new URL('../public/projects/book-api/',import.meta.url);
const table=Array.from({length:256},(_,i)=>{let n=i;for(let j=0;j<8;j++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc=buf=>{let n=0xffffffff;for(const b of buf)n=table[(n^b)&255]^(n>>>8);return (n^0xffffffff)>>>0};
let offset=0;const blocks=[],central=[];
const names=(await readdir(root)).filter(x=>/^[a-zA-Z0-9_.-]+$/.test(x)).sort();
for(const name of names){
 const data=await readFile(new URL(name,root)),filename=Buffer.from('book-api/'+name),sum=crc(data);
 const h=Buffer.alloc(30);h.writeUInt32LE(0x04034b50,0);h.writeUInt16LE(20,4);h.writeUInt16LE(33,12);h.writeUInt32LE(sum,14);h.writeUInt32LE(data.length,18);h.writeUInt32LE(data.length,22);h.writeUInt16LE(filename.length,26);
 blocks.push(h,filename,data);
 const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(33,14);c.writeUInt32LE(sum,16);c.writeUInt32LE(data.length,20);c.writeUInt32LE(data.length,24);c.writeUInt16LE(filename.length,28);c.writeUInt32LE(offset,42);
 central.push(c,filename);offset+=h.length+filename.length+data.length;
}
const dir=Buffer.concat(central),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(names.length,8);end.writeUInt16LE(names.length,10);end.writeUInt32LE(dir.length,12);end.writeUInt32LE(offset,16);
await writeFile(new URL('../public/projects/book-api.zip',import.meta.url),Buffer.concat([...blocks,dir,end]));
