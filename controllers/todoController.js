import { getAllTodos, addTodo, toggleTodo, deleteTodo } from "../models/todo.js";

export function showTodos(req, res) {
  const { status } = req.query;
  const todos = getAllTodos(status) || [];
  res.render("index", { title: "Список задач", todos, status: status || "all" });
}

export function showNewForm(req, res) {
  res.render("new", { title: "Добавить задачу" });
}

export function createTodo(req, res) {
  const { title } = req.body;
  if (title && title.trim()) {
    addTodo(title.trim());
  }
  res.redirect("/");
}

export function toggleTodoStatus(req, res) {
  toggleTodo(req.params.id);
  res.redirect("/");
}

export function deleteTodoItem(req, res) {
  deleteTodo(req.params.id);
  res.redirect("/");
}
