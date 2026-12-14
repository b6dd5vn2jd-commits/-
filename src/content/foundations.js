import a from './foundations-a.js';
import b from './foundations-b.js';
export const foundations=[...a,...b];
const byId=new Map(foundations.map(x=>[x.id,x]));
export const foundationFor=id=>byId.get(id);
export function enrichLesson(lesson){
 if(lesson.revision)return lesson;
 const study=foundationFor(lesson.id);
 if(!study)return lesson;
 return {...lesson,study,tasks:[...lesson.tasks,study.practice]};
}
export const bookLabel='Эрик Мэтиз · Изучаем Python · Питер, 2020';
export const readingFor=study=>study.chapter?bookLabel+' · гл. '+study.chapter+', с. '+study.pages:'Дополнительная тема PyLearn · авторская практика';
