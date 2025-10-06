# Лабораторная работа №1  
## Введение в Express.js. Создание простого приложения "ToDo List"


---

## Цель работы

- Понять базовую связку **Express + MVC**: контроллеры, роуты, представления.  
- Научиться обрабатывать формы (GET/POST), передавать данные в шаблоны и делать redirect после успешной отправки.  
- Реализовать минимальное приложение без БД с хранением данных в памяти процесса.

---

## Условие

Разработать приложение "ToDo List" с возможностью:  
- Просмотра списка задач.  
- Создания новой задачи.  
- Переключения статуса задачи (выполнена/не выполнена).  
- Удаления задачи.

---

## Ход выполнения

### Шаг 1. Инициализация проекта

Создана директория проекта и установлены зависимости.

```bash
mkdir todo-app
cd todo-app
npm init -y
npm install express dotenv pug
```

Создан `.env` файл с параметрами.
```
APP_NAME=TodoApp
PORT=3000
NODE_ENV=development
```

---

### Шаг 2. Структура проекта

Приведена структура проекта.
```
todo-app/
├── controllers/
│   ├── todoController.js
│   └── aboutController.js
├── models/
│   └── todo.js
├── routes/
│   └── index.js
├── views/
│   ├── index.pug
│   ├── new.pug
│   ├── about.pug
│   ├── layout.pug
│   └── 404.pug
├── public/
│   └── styles.css
├── .env
├── app.js
├── package.json
```

---

### Шаг 3. Настройка Express
```
import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import routes from './routes/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(process.cwd(), 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), 'public')));

app.use('/', routes);

app.use((req, res) => {
  res.status(404).render('404', { title: "Страница не найдена" });
});

app.listen(PORT, () => {
  console.log(`${process.env.APP_NAME} запущено на http://localhost:${PORT}`);
});
```

---

### Шаг 4. Логика приложения

#### Модель задачи
```
export let todos = [];

export function createTodo(title) {
  const todo = { id: Date.now().toString(), title, completed: false };
  todos.push(todo);
}

export function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.completed = !todo.completed;
}

export function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
}
```

#### Контроллер задач
```
import { todos, createTodo, toggleTodo, deleteTodo } from '../models/todo.js';

export const listTodos = (req, res) => {
  const status = req.query.status || "all";
  let filteredTodos = todos;
  if (status === "active") filteredTodos = todos.filter(t => !t.completed);
  if (status === "completed") filteredTodos = todos.filter(t => t.completed);
  res.render('index', { title: "Список задач", todos: filteredTodos, status });
};

export const newTodoForm = (req, res) => {
  res.render('new', { title: "Создать задачу" });
};

export const createNewTodo = (req, res) => {
  createTodo(req.body.title);
  res.redirect('/');
};

export const toggleTodoStatus = (req, res) => {
  toggleTodo(req.params.id);
  res.redirect('/');
};

export const deleteTodoById = (req, res) => {
  deleteTodo(req.params.id);
  res.redirect('/');
};
```

#### Контроллер страницы "О нас"
```
export const aboutPage = (req, res) => {
  res.render('about', { title: "О нас" });
};
```

#### Роуты
```
import express from 'express';
import { listTodos, newTodoForm, createNewTodo, toggleTodoStatus, deleteTodoById } from '../controllers/todoController.js';
import { aboutPage } from '../controllers/aboutController.js';

const router = express.Router();

router.get('/', listTodos);
router.get('/new', newTodoForm);
router.post('/new', createNewTodo);
router.post('/:id/toggle', toggleTodoStatus);
router.post('/:id/delete', deleteTodoById);
router.get('/about', aboutPage);

export default router;
```
---

### Шаг 5. Представления (Pug-шаблоны)
```
doctype html
html
  head
    title= title
    link(rel="stylesheet", href="/styles.css")
  body
    header
      h1 #{title}
      nav
        a(href="/") Главная
        a(href="/new") Создать задачу
        a(href="/about") О нас
    block content
```
```
extends layout

block content
  form(action="/", method="get")
    select(name="status")
      option(value="all" selected=(status==='all')) Все задачи
      option(value="active" selected=(status==='active')) Активные
      option(value="completed" selected=(status==='completed')) Выполненные
    button(type="submit") Фильтр

  if todos.length
    ul
      each todo in todos
        li
          span(style=todo.completed ? "text-decoration: line-through;" : "") #{todo.title}
          form(action=`/${todo.id}/toggle`, method="post", style="display:inline")
            button(type="submit") ✅
          form(action=`/${todo.id}/delete`, method="post", style="display:inline")
            button(type="submit") ❌
  else
    p Нет задач.
```
```
extends layout

block content
  form(action="/new", method="post")
    label(for="title") Название задачи:
    input(type="text", name="title", required)
    button(type="submit") Создать
```
```
extends layout

block content
  p Это приложение ToDo List, созданное на Express.js с использованием MVC.
```
```
extends layout

block content
  h2 404 - Страница не найдена
  p Извините, запрашиваемая страница не существует.
```

---

### Шаг 6. Запуск проекта

Запуск проекта осуществляется командой:
```bash
npm start
```

---

### Открыть в браузере

После запуска сервера (`npm start`) откройте браузер и перейдите по следующим ссылкам:

- [http://localhost:3000/](http://localhost:3000/) — Главная страница с ToDo-листом  
- [http://localhost:3000/new](http://localhost:3000/new) — Форма создания новой задачи  
- [http://localhost:3000/about](http://localhost:3000/about) — Страница "О нас"  
- Любой другой путь — страница "404 Not Found"

---

## Контрольные вопросы

### 1. Чем отличаются HTML-маршруты от REST API?

HTML-маршруты отвечают HTML-страницами, которые отображаются браузером.  
REST API возвращают данные в формате JSON, которые используются клиентскими приложениями или фронтендом для динамического обновления страницы.

```javascript
// Пример HTML-маршрута
app.get("/", (req, res) => {
  res.render("index", { todos });
});

// Пример REST API
app.get("/api/todos", (req, res) => {
  res.json({ todos });
});
```

---

### 2. Что такое res.render и res.json? В каких случаях что использовать?

- **res.render(view, data)** — рендерит шаблон с переданными данными. Используется для отдачи HTML-страниц.  
- **res.json(data)** — возвращает JSON-ответ. Используется в API для передачи данных между сервером и клиентом.

```
// res.render — отдаёт HTML-шаблон
res.render("index", { todos });

// res.json — отдаёт JSON
res.json({ todos });
```

---

### 3. Что такое middleware в Express и для чего используется express.urlencoded?

**Middleware** — это функции, которые обрабатывают запросы перед тем, как они попадут к конечному обработчику маршрута.  
Они могут изменять запрос, ответ или выполнять другие действия (например, логирование).

**express.urlencoded({ extended: true })** — middleware, которое разбирает данные формы из POST-запроса и помещает их в `req.body`.
```
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Пример middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
```

---

## Вывод

В ходе лабораторной работы было создано минимальное приложение "ToDo List" с использованием Express.js и архитектуры MVC.  
В процессе были изучены:
- Инициализация проекта Node.js.
- Настройка Express и Pug.
- Работа с middleware.
- Организация структуры проекта по MVC.
- Создание роутов, контроллеров, моделей и представлений.
- Обработка форм и редиректов.
