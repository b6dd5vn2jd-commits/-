export const emptyProgress=()=>({xp:0,days:[],completed:[],reviews:{},theme:'light'});
export const intervals=[1,3,7,14];
export function dayKey(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
export function afterDays(n,date=new Date()){const d=new Date(date);d.setDate(d.getDate()+n);return dayKey(d);}
export function streak(state,date=new Date()){const days=new Set(state.days);let offset=days.has(dayKey(date))?0:-1,count=0;while(days.has(afterDays(offset,date))){count++;offset--;}return count;}
export function lessonReward(results){return results.filter(r=>r.status==='correct').length*10+(results.length>0&&results.every(r=>r.status==='correct')?20:0);}
export function finishLesson(state,lesson,results,date=new Date()){
 const reviews={...state.reviews};
 for(const r of results)if(r.status==='incorrect'){const key=lesson.id+':'+r.taskIndex;reviews[key]={key,lessonId:lesson.id,taskIndex:r.taskIndex,task:lesson.tasks[r.taskIndex],stage:0,due:afterDays(1,date)};}
 return {...state,xp:state.xp+lessonReward(results),days:[...new Set([...state.days,dayKey(date)])],completed:[...new Set([...state.completed,lesson.id])],reviews};
}
export function finishReview(state,key,status,date=new Date()){
 const item=state.reviews[key];if(!item)return state;
 const reviews={...state.reviews};
 if(status==='correct'){const stage=item.stage+1;if(stage>=intervals.length)delete reviews[key];else reviews[key]={...item,stage,due:afterDays(intervals[stage],date)};}
 else reviews[key]={...item,stage:0,due:afterDays(1,date)};
 return {...state,reviews,xp:state.xp+(status==='correct'?5:0),days:[...new Set([...state.days,dayKey(date)])]};
}
export const dueReviews=(state,date=new Date())=>Object.values(state.reviews).filter(x=>x.due<=dayKey(date)).sort((a,b)=>a.due.localeCompare(b.due));
