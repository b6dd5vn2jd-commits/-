import a from './academy-practice-a.js';
import b from './academy-practice-b.js';
import c from './academy-practice-c.js';
export const practiceRecords=[...a,...b,...c];
function quiz(question,correct,wrong1,wrong2,explain,i){
 const options=[correct,wrong1,wrong2],answer=i%3;
 [options[0],options[answer]]=[options[answer],options[0]];
 return {type:'quiz',question,options,answer,explain};
}
const extra=new Map(practiceRecords.map(([id,code,answer,explain,question,correct,wrong1,wrong2,why],i)=>[
 id,[{type:'predict',prompt:'Предскажи точный вывод программы',code,answer,explain},quiz(question,correct,wrong1,wrong2,why,i)]
]));
const sqlScenarios={
 'select':['Какой запрос возвращает только title и pages?','SELECT title,pages FROM books','SELECT books FROM title,pages','DELETE title,pages FROM books','Список после SELECT определяет выбранные поля.'],
 'where':['Какая часть запроса выбирает строки категории backend?',"WHERE category='backend'","ORDER BY category='backend'","GROUP BY 'backend'","WHERE фильтрует отдельные строки."],
 'order':['Как получить самую короткую книгу?','ORDER BY pages ASC, id LIMIT 1','ORDER BY pages DESC LIMIT 1','LIMIT 1 без сортировки','ASC сортирует по возрастанию.'],
 'like':['Как найти названия, оканчивающиеся на API?',"LIKE '%API'","LIKE 'API%'","LIKE 'API_'","Процент перед API допускает произвольный префикс."],
 'distinct':['Что возвращает SELECT DISTINCT category, pages?','Уникальные пары category и pages','Только уникальные category','Только первую строку таблицы','DISTINCT применяется ко всей комбинации выбранных столбцов.'],
 'count':['Как посчитать число заполненных author_id?','COUNT(author_id)','SUM(author_id)','COUNT(*) в любой ситуации','COUNT(column) пропускает NULL.'],
 'group':['Как посчитать сумму страниц каждой категории?','SELECT category,SUM(pages) FROM books GROUP BY category','SELECT SUM(pages) FROM books','SELECT category,pages FROM books ORDER BY category','GROUP BY задаёт группы, SUM агрегирует значения.'],
 'having':['В каком порядке логически применяются фильтры?','WHERE, GROUP BY, HAVING','HAVING, WHERE, GROUP BY','GROUP BY, HAVING, WHERE','WHERE фильтрует строки до агрегирования.'],
 'join':['Что случится с книгой без подходящего автора при INNER JOIN?','Она не попадёт в результат','Её автор автоматически будет создан','Она обязательно появится с NULL','INNER JOIN сохраняет только совпадающие пары.'],
 'left-join':['Что вернёт LEFT JOIN для отсутствующего автора?','Книгу и NULL в поле автора','Только автора, без книги','Ошибку для каждой такой книги','LEFT JOIN сохраняет строки левой таблицы.'],
 'null':['Как выбрать книги с назначенным автором?','WHERE author_id IS NOT NULL','WHERE author_id != NULL','WHERE author_id = NULL','IS NOT NULL проверяет наличие значения.'],
 'subquery':['Что сравнивает WHERE pages > (SELECT AVG(pages) FROM books)?','Страницы каждой книги со средним по всем книгам','Только две случайные строки','Названия книг по алфавиту','Подзапрос вычисляет одно среднее значение.'],
 'params':['Как передать title в db.execute с одним знаком ?','(title,)','title напрямую как SQL','f-строкой в самом SQL','Кортеж с одним параметром отделяет значение от текста запроса.'],
 'insert':['Что использовать для id только что добавленной строки?','cursor.lastrowid','cursor.description','SELECT MAX(id) из любой базы','lastrowid относится к выполненной вставке курсора.'],
 'update':['Как удалить только книгу id=5?','DELETE FROM books WHERE id=5','DELETE FROM books','DROP TABLE books','WHERE ограничивает удаляемые строки.'],
 'constraints':['Как запретить два одинаковых title?','UNIQUE(title)','ORDER BY title','LIMIT 1','UNIQUE обеспечивает ограничение на уровне схемы.'],
 'transactions':['Когда фиксировать две связанные операции?','После успеха обеих операций','После первой, независимо от второй','До любых проверок','Связанные изменения фиксируются одной транзакцией.'],
 'indexes':['Какой недостаток может иметь дополнительный индекс?','Место на диске и накладные расходы при изменении данных','Запрет всех SELECT','Автоматическое удаление таблицы','Индекс требует обслуживания при записи.']
};
export function enrichAcademyLesson(lesson){
 if(lesson.revision)return lesson;
 const tasks=extra.get(lesson.id);if(!tasks)return lesson;
 const original=lesson.tasks.slice();
 if(lesson.id.startsWith('sql-')){
  const row=sqlScenarios[lesson.id.slice(4)];
  if(row)original[0]=quiz(...row,practiceRecords.findIndex(r=>r[0]===lesson.id));
 }
 return {...lesson,tasks:[...original.slice(0,-1),...tasks,original.at(-1)]};
}
export const academyPracticeFor=id=>extra.get(id)||[];
