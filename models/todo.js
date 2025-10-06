let todos = [];
let nextId = 1;

export function getAllTodos(status) {
  if (!todos) todos = []; // защита от undefined
  if (status === "active") return todos.filter(t => !t.done);
  if (status === "completed") return todos.filter(t => t.done);
  return todos;
}

export function addTodo(title) {
  todos.push({ id: nextId++, title, done: false });
}

export function toggleTodo(id) {
  const todo = todos.find(t => t.id === parseInt(id));
  if (todo) todo.done = !todo.done;
}

export function deleteTodo(id) {
  todos = todos.filter(t => t.id !== parseInt(id));
}
