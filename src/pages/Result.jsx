import MetricIcon from '../components/MetricIcon.jsx';
import {lessonReward} from '../services/progress.js';
export default function Result({lesson,results,onNext,onHome}){
 const correct=results.filter(x=>x.status==='correct').length;
 const errors=results.filter(x=>x.status==='incorrect').length;
 const skipped=results.filter(x=>x.status==='skipped').length;
 return <section className="page"><div className="award-art"><MetricIcon name="award"/></div><h1>{skipped?'Практика завершена частично':'Урок завершён!'}</h1><p>{lesson.title}</p><div className="panel result-grid"><div>Правильно<strong>{correct}</strong></div><div>Ошибки<strong>{errors}</strong></div><div>Пропущено<strong>{skipped}</strong></div></div><p className="reward"><MetricIcon name="xp"/> +{lessonReward(results)} XP</p><button className="primary" onClick={onNext}>Следующий урок →</button><button onClick={onHome}>Вернуться к программе</button></section>;
}