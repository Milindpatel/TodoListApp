(function () {
  'use strict';

  var storage = (function () {
    try {
      return window.localStorage;
    } catch (e) {
      return null;
    }
  })();

  var list = document.getElementById('todo-list');
  var input = document.getElementById('new-todo');
  var toggleInput = document.getElementById('toggle-input');
  var count = document.getElementById('count');
  var clearButton = document.getElementById('clear-completed');
  var todos = TodoStore.load(storage);

  var TRASH =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2zm-3 6h12l-1 12H7L6 9z"/></svg>';

  function update(next) {
    todos = next;
    TodoStore.save(storage, todos);
    render();
  }

  function render() {
    list.textContent = '';
    todos.forEach(function (todo) {
      var li = document.createElement('li');
      li.className = todo.done ? 'completed' : '';

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'delete';
      del.innerHTML = TRASH; // static markup, no user data
      del.setAttribute('aria-label', 'Delete "' + todo.text + '"');
      del.addEventListener('click', function () {
        li.classList.add('removing');
        setTimeout(function () { update(TodoStore.remove(todos, todo.id)); }, 250);
      });

      var label = document.createElement('button');
      label.type = 'button';
      label.className = 'text';
      label.textContent = todo.text; // textContent: user input is never parsed as HTML
      label.setAttribute('aria-pressed', String(todo.done));
      label.addEventListener('click', function () { update(TodoStore.toggle(todos, todo.id)); });

      li.appendChild(del);
      li.appendChild(label);
      list.appendChild(li);
    });

    var left = todos.filter(function (t) { return !t.done; }).length;
    count.textContent = left + (left === 1 ? ' item left' : ' items left');
    clearButton.hidden = todos.length === left;
  }

  input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      update(TodoStore.add(todos, input.value));
      input.value = '';
    }
  });

  toggleInput.addEventListener('click', function () {
    var hidden = input.classList.toggle('hidden');
    toggleInput.setAttribute('aria-expanded', String(!hidden));
    if (!hidden) input.focus();
  });

  clearButton.addEventListener('click', function () { update(TodoStore.clearCompleted(todos)); });

  render();
})();
