const prefix='pylearn-draft:';
export function readDraft(id){try{return JSON.parse(localStorage.getItem(prefix+id))}catch{return null}}
export function writeDraft(id,value){try{localStorage.setItem(prefix+id,JSON.stringify(value))}catch{/* IndexedDB progress remains available */}}
export function clearDraft(id){try{localStorage.removeItem(prefix+id)}catch{}}
export function clearAllDrafts(){try{for(const k of Object.keys(localStorage))if(k.startsWith(prefix))localStorage.removeItem(k)}catch{}}
