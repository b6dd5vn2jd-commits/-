async function loadJSON(path){const r=await fetch(path);if(!r.ok)throw new Error('Не удалось загрузить '+path);return r.json();}
export const loadContentIndex=()=>loadJSON('/content/index.json');
export const loadLesson=file=>loadJSON('/content/'+file);
export const getAllLessons=index=>index.levels.flatMap(l=>l.modules.flatMap(m=>m.lessons));