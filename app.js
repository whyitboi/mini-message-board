import express from "express";
import { CustomNotFoundError } from "./errors/CustomNotFoundErrors.js";
import path from "node:path";

const port = process.env.PORT_ENV ?? 8080;
const hostName = "localhost";
const app = express();
const assetPath = path.join(import.meta.dirname, "public");
app.use(express.static(assetPath));

const links = [
  { href: "/", text: "Home" },
  { href: "/new", text: "New" },
];

//Views
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  const page = links.find((link) => link.text === "Home");
  res.render("index", { links: links, title: page.text });
});
app.get("pages/new", (req, res) => {
  const page = links.find((link) => link.text === "About");
  res.render("pages/new", { links: links, title: page.text });
});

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
