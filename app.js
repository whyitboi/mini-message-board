import express from "express";
import { authorRouter } from "./routes/authorRouter.js";
import { expressRouter } from "./routes/expressRouter.js";
import { bookRouter } from "./routes/bookRouter.js";
import { CustomNotFoundError } from "./errors/CustomNotFoundErrors.js";
import path from "node:path";

const port = process.env.PORT_ENV ?? 8080;
const hostName = "localhost";
const app = express();

const links = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About" },
];

const users = ["Rose", "Cake", "Beef"];

const assetPath = path.join(import.meta.dirname, "public");

//Views
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  const page = links.find((link) => link.text === "Home");
  res.render("index", { links: links, users: users, title: page.text });
});
app.get("/about", (req, res) => {
  const page = links.find((link) => link.text === "About");
  res.render("about", { links: links, title: page.text });
});
app.use(express.static(assetPath));

//Routers
app.use("/author", authorRouter);
app.use("/book", bookRouter);
app.use("/", expressRouter);

app.listen(port, (error) => {
  if (error) throw new Error(error.message);
  console.log(`Server has started at ${hostName}:${port}`);
});

app.use((req, res) => {
  throw new CustomNotFoundError("Page not found");
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});
