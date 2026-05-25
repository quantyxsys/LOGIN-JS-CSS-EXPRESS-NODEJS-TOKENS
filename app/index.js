import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import { methods as authentication } from "../controllers/authentication.controllers.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
import { methods as authorization } from "../middlewares/authorization.js";
import dotenv from 'dotenv';
dotenv.config();


//server
const app = express();

app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());
app.use(cookieParser())

app.set("port", 4000);

app.listen(app.get("port"), () => {
  console.log("Servidor corriendo en el puerto", app.get("port"));
});

//rutas

app.get("/", authorization.soloPublico,(req, res) => {
  res.sendFile(path.join(__dirname,"../pages/login.html"));
});
app.get("/register", authorization.soloPublico,(req, res) => {
  res.sendFile(path.join(__dirname, "../pages/register.html"));
});
app.get("/admin", authorization.soloAdmin,(req, res) => {
  res.sendFile(path.join(__dirname, "../pages/admin/admin.html"));
});

app.post("/api/register", authentication.register);
app.post("/api/login", authentication.login);



