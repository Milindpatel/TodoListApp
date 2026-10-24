/* Pure to-do list logic and storage. Works in the browser (window.TodoStore) and Node (require). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TodoStore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var KEY = 'todos';
  var DEFAULTS = ['Go to Potions Class', 'Buy New Robes', 'Visit Hagrid'];

  function makeId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function defaults() {
    return DEFAULTS.map(function (text) { return { id: makeId(), text: text, done: false }; });
  }

  /** Reads the list from storage; falls back to the sample list if missing or corrupt. */
  function load(storage) {
    try {
      var raw = storage && storage.getItem(KEY);
      if (!raw) return defaults();
      var list = JSON.parse(raw);
      if (!Array.isArray(list)) return defaults();
      return list.filter(function (t) { return t && typeof t.text === 'string'; }).map(function (t) {
        return { id: String(t.id || makeId()), text: t.text, done: !!t.done };
      });
    } catch (e) {
      return defaults();
    }
  }

  function save(storage, todos) {
    try {
      storage.setItem(KEY, JSON.stringify(todos));
    } catch (e) {
      /* storage full or unavailable: keep working in memory */
    }
  }

  function add(todos, text) {
    var trimmed = String(text).trim();
    if (!trimmed) return todos;
    return todos.concat([{ id: makeId(), text: trimmed.slice(0, 200), done: false }]);
  }

  function toggle(todos, id) {
    return todos.map(function (t) { return t.id === id ? { id: t.id, text: t.text, done: !t.done } : t; });
  }

  function remove(todos, id) {
    return todos.filter(function (t) { return t.id !== id; });
  }

  function clearCompleted(todos) {
    return todos.filter(function (t) { return !t.done; });
  }

  return { load: load, save: save, add: add, toggle: toggle, remove: remove, clearCompleted: clearCompleted };
});
