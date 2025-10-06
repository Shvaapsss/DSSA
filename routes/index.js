import express from "express";
import {
  showTodos,
  showNewForm,
  createTodo,
  toggleTodoStatus,
  deleteTodoItem
} from "../controllers/todoController.js";
import { showAbout } from "../controllers/aboutController.js";

const router = express.Router();

router.get("/", showTodos);
router.get("/new", showNewForm);
router.post("/new", createTodo);
router.post("/:id/toggle", toggleTodoStatus);
router.post("/:id/delete", deleteTodoItem);
router.get("/about", showAbout);

export default router;
