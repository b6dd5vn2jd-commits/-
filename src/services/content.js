import {enrichAcademyLesson} from '../content/academy-practice.js';
import {enrichLesson,foundationFor} from '../content/foundations.js';
async function loadJSON(path){const r=await fetch(path);if(!r.ok)throw new Error('Не удалось загрузить '+path);return r.json();}
export const loadContentIndex=async()=>{const index=await loadJSON('/content/index.json');return {...index,levels:index.levels.map(l=>({...l,modules:l.modules.map(m=>({...m,lessons:m.lessons.map(item=>({...item,study:!item.revision&&!!foundationFor(item.id)}))}))}))};};
export const loadLesson=async file=>enrichAcademyLesson(enrichLesson(await loadJSON('/content/'+file)));
export const getAllLessons=index=>index.levels.flatMap(l=>l.modules.flatMap(m=>m.lessons));