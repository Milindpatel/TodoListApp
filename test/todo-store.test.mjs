import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const Store = createRequire(import.meta.url)('../assets/js/todo-store.js');

function memoryStorage(initial) {
  const data = { ...initial };
  return { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; }, data };
}

test('starts with the sample list and persists changes', () => {
  const storage = memoryStorage();
  let todos = Store.load(storage);
  assert.equal(todos.length, 3);

  todos = Store.add(todos, '  Feed Hedwig  ');
  Store.save(storage, todos);
  const reloaded = Store.load(storage);
  assert.equal(reloaded.at(-1).text, 'Feed Hedwig');
});

test('ignores blank input and caps length', () => {
  const todos = Store.add([], '   ');
  assert.equal(todos.length, 0);
  assert.equal(Store.add([], 'x'.repeat(500))[0].text.length, 200);
});

test('toggle, remove and clear completed', () => {
  let todos = Store.add(Store.add([], 'a'), 'b');
  const [a, b] = todos;
  todos = Store.toggle(todos, a.id);
  assert.equal(todos[0].done, true);
  assert.deepEqual(Store.clearCompleted(todos).map((t) => t.text), ['b']);
  assert.deepEqual(Store.remove(todos, b.id).map((t) => t.text), ['a']);
});

test('recovers from corrupt storage', () => {
  assert.equal(Store.load(memoryStorage({ todos: '{not json' })).length, 3);
  assert.equal(Store.load(memoryStorage({ todos: '{"a":1}' })).length, 3);
  assert.deepEqual(Store.load(memoryStorage({ todos: '[{"text":"ok","done":1},{"bad":true}]' })).map((t) => [t.text, t.done]), [['ok', true]]);
});
