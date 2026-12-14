export const books=[
 ['01','Изучаем Python','Эрик Мэтиз','Основы · Питер, 2020'],
 ['02','Fluent Python','Лучано Рамальо','Продвинутый Python · 2-е изд.'],
 ['03','Beyond the Basic Stuff with Python','Эл Свейгарт','Инженерные навыки · 2021'],
 ['04','The Big Book of Small Python Projects','Эл Свейгарт','Мастерская · 2021'],
 ['05','FastAPI: Modern Python Web Development','Билл Любанович','Backend · 2024'],
 ['06','Паттерны разработки на Python','Гарри Персиваль, Боб Грегори','Архитектура']
];
export const plannedHours=lessons=>lessons.reduce((n,l)=>n+(l.minutes||0),0)/60;
export const durationLabel=minutes=>minutes>=60?Math.floor(minutes/60)+' ч'+(minutes%60?' '+minutes%60+' мин':''):minutes+' мин';
export const estimate=hours=>Number.isInteger(hours)?String(hours):hours.toFixed(1).replace('.',',');
