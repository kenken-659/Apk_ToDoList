let todos = [];

function addTodo() {
  const textEl = document.getElementById("todo-text");
  const dateEl = document.getElementById("todo-date");
  const text = textEl.value.trim();
  const date = dateEl.value;
  if (text === "") return;

  todos.push({ text, date, completed: false });
  textEl.value = "";
  dateEl.value = "";
  renderTodos();
}

function toggleTodo(index) {
  if (index < 0 || index >= todos.length) return;
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

function deleteTodo(index) {
  if (index < 0 || index >= todos.length) return;
  todos.splice(index, 1);
  renderTodos();
}

function editTodo(index) {
  if (index < 0 || index >= todos.length) return;
  const todo = todos[index];
  const list = document.getElementById('todo-list');
  // find the li corresponding to this todo (by reference)
  const lis = Array.from(list.children);
  const li = lis.find(el => el.dataset.idx === String(index));
  if (!li) return;

  const textSpan = li.querySelector('.todo-text');
  const input = document.createElement('input');
  input.type = 'text';
  input.value = todo.text;
  input.className = 'edit-input';
  textSpan.replaceWith(input);
  input.focus();

  function finish(save) {
    if (save) {
      const newText = input.value.trim();
      if (newText === '') {
        // if empty, delete
        deleteTodo(index);
        return;
      }
      todo.text = newText;
    }
    renderTodos();
  }

  function onKey(e) {
    if (e.key === 'Enter') { finish(true); }
    if (e.key === 'Escape') { finish(false); }
  }

  input.addEventListener('keydown', onKey);
  input.addEventListener('blur', () => finish(true));
}

function filterTodos(filter) {
  renderTodos(filter);
}

function renderTodos(filter = "all") {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  let filtered = todos;
  if (filter === "active") {
    filtered = todos.filter(todo => !todo.completed);
  } else if (filter === "completed") {
    filtered = todos.filter(todo => todo.completed);
  }

  filtered.forEach((todo) => {
    const realIndex = todos.indexOf(todo);

    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";
    li.dataset.idx = realIndex;

    const left = document.createElement('div');
    left.style.display = 'flex';
    left.style.alignItems = 'center';
    left.style.gap = '8px';

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = `${todo.text} ${todo.date ? '(' + todo.date + ')' : ''}`;
    span.style.cursor = 'pointer';
    span.addEventListener('click', () => toggleTodo(realIndex));

    left.appendChild(span);

    const actions = document.createElement('div');
    actions.className = 'item-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'action-btn edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.title = 'Edit tugas';
    editBtn.addEventListener('click', () => editTodo(realIndex));

    const delBtn = document.createElement('button');
    delBtn.className = 'action-btn del-btn';
    delBtn.textContent = 'Hapus';
    delBtn.title = 'Hapus tugas';
    delBtn.addEventListener('click', () => deleteTodo(realIndex));

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(actions);
    list.appendChild(li);
  });
}