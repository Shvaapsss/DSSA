import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import indexRoutes from "./routes/index.js"; // важен .js

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRoutes); // подключение роутов

app.use((req, res) => {
  res.status(404).render("404", { title: "Страница не найдена" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`${process.env.APP_NAME} запущен на порту ${PORT}`));
