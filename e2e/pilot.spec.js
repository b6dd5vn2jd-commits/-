import {test,expect} from '@playwright/test';
test('pilot lesson, Python execution, retry, draft and progress',async({page})=>{
 test.setTimeout(180000);
 await page.goto('http://127.0.0.1:4173');
 const index=await (await page.request.get('http://127.0.0.1:4173/content/index.json')).json();
 const count=index.levels.flatMap(l=>l.modules.flatMap(m=>m.lessons)).length;
 await expect(page.getByText(`${count} уроков`,{exact:false}).first()).toBeVisible();
 await page.getByRole('button',{name:'Продолжить обучение'}).click();
 await expect(page.getByRole('heading',{name:'Первая программа: запуск и вывод текста'})).toBeVisible();
 await page.getByRole('button',{name:/Начать практику/}).click();
 const lesson=await (await page.request.get('http://127.0.0.1:4173/content/1.1-print.json')).json();
 for(const t of lesson.tasks){
  if(t.type==='quiz')await page.getByRole('button',{name:t.options[t.answer],exact:true}).click();
  if(t.type==='predict')await page.getByRole('textbox',{name:'Ответ',exact:true}).fill(t.answer);
  if(t.type==='fill')await page.getByRole('textbox',{name:'Пропуск'}).fill(t.answers[0]);
  if(t.type==='script'||t.type==='find-error'){
   const editor=page.getByRole('textbox',{name:'Редактор Python'});
   await editor.fill('print("wrong")');
   await page.getByRole('button',{name:'Проверить',exact:true}).click();
   await expect(page.getByText('Неверно',{exact:true})).toBeVisible({timeout:90000});
   await page.getByRole('button',{name:'Попробовать снова'}).click();
   await editor.fill(t.solution);
   await page.reload();
   await page.getByRole('button',{name:'Продолжить обучение'}).click();
   await expect(page.getByRole('textbox',{name:'Редактор Python'})).toHaveText(t.solution);
  }
  await page.getByRole('button',{name:'Проверить',exact:true}).click();
  await expect(page.getByText('Правильно!',{exact:true})).toBeVisible({timeout:90000});
  await page.getByRole('button',{name:/Дальше/}).click();
 }
 await expect(page.getByRole('heading',{name:'Урок завершён!'})).toBeVisible();
 await page.reload();
 await expect(page.getByText(`1/${count}`,{exact:true}).first()).toBeVisible();
});
