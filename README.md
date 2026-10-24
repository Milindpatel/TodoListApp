# To-Do List

A small to-do list app in plain HTML, CSS and JavaScript (no libraries).

![CI](https://github.com/Milindpatel/TodoListApp/actions/workflows/ci.yml/badge.svg)

## Features

- Type a to-do and press <kbd>Enter</kbd> to add it; the <kbd>+</kbd> button shows/hides the input.
- Click (or press <kbd>Enter</kbd> on) a to-do to mark it done; hover or tab to the red trash button to delete it.
- "Clear completed" and a count of items left.
- Saved in the browser's `localStorage`, so the list survives reloads.
- To-do text is inserted as text, never as HTML.

## Run

Open `index.html` in a browser. To publish, enable **Settings → Pages → Deploy from a branch** (`master`, root).

## Tests

```bash
node --test      # Node 20+
```

## Files

```
index.html
assets/css/todos.css
assets/js/todo-store.js   list logic + storage (unit-tested)
assets/js/todos.js        rendering and event handling
test/                     node:test tests
```
