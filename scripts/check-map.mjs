import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const map = read('../docs/CURRICULUM_MAP.json');
const index = read('../public/content/index.json');
const old = index.levels.flatMap(l => l.modules.flatMap(m => m.lessons.map(x => x.id)));
assert.equal(new Set(old).size, old.length, 'Повтор ID в индексе');
const legacy=map.filter(x=>x.existing_id).map(x=>x.existing_id);
assert.equal(new Set(legacy).size,180);
for(const id of legacy)assert.ok(old.includes(id), 'Потерян старый ID: '+id);
const byId = new Map(), orders = new Set(), concepts = new Map();
for (const r of map) {
  for (const k of ['id','title','module','key_idea']) assert.ok(typeof r[k] === 'string' && r[k].trim(), `Пустое поле ${k}: ${r.id}`);
  assert.ok(!byId.has(r.id), `Повтор ID: ${r.id}`);
  assert.ok(Number.isInteger(r.order) && r.order > 0 && !orders.has(r.order), `Некорректный order: ${r.id}`);
  assert.ok(['lesson','review','checkpoint','project'].includes(r.kind), `Тип: ${r.id}`);
  assert.ok(Array.isArray(r.requires) && Array.isArray(r.introduces), `Массивы: ${r.id}`);
  assert.equal(r.existing_id, legacy.includes(r.id) ? r.id : null, `Старый ID: ${r.id}`);
  byId.set(r.id,r); orders.add(r.order);
  for (const c of r.introduces) {
    assert.ok(typeof c === 'string' && c.trim(), `Пустое понятие: ${r.id}`);
    assert.ok(!concepts.has(c), `Понятие ${c}: ${concepts.get(c)} и ${r.id}`); concepts.set(c,r.id);
  }
}
for (const id of old) assert.ok(byId.has(id), `Потерян старый ID: ${id}`);
for (const [i,r] of map.entries()) {
  assert.equal(r.order,i+1, `Непоследовательный порядок: ${r.id}`);
  assert.equal(new Set(r.requires).size,r.requires.length, `Повтор зависимости: ${r.id}`);
  for (const id of r.requires) { assert.ok(byId.has(id), `Неизвестная зависимость: ${r.id} -> ${id}`); assert.ok(byId.get(id).order < r.order, `Ссылка вперёд: ${r.id} -> ${id}`); }
}
const active = new Set(), done = new Set();
function visit(id) { assert.ok(!active.has(id), `Цикл: ${id}`); if(done.has(id)) return; active.add(id); for(const dep of byId.get(id).requires) visit(dep); active.delete(id); done.add(id); }
for(const id of byId.keys()) visit(id);
console.log(`Карта: ${map.length}; старых ID: ${legacy.length}; уникальных понятий: ${concepts.size}; циклов и ссылок вперёд нет.`);
