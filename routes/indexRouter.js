import { Router } from "express";

export const indexRouter = Router();

const messages = [
  { text: "Hi there!", user: "Amando", added: new Date() },
  { text: "Hello World!", user: "Charles", added: new Date() },
];

indexRouter.get("/", (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Home");
  res.render("index", {
    title: page.text,
    messages: messages,
    links: req.app.locals.links,
  });
});

//new message route
indexRouter.get("/new", (req, res) => {
  const page = req.app.locals.links.find((link) => link.href === "/new");
  res.render("new", {
    title: page.text,
    messages: messages,
    links: req.app.locals.links,
  });
});
indexRouter.post("/new", (req, res) => {
  const fullName = req.body.name;
  const msg = req.body.message;
  messages.push({ user: fullName, text: msg, added: new Date() });
  res.redirect("/");
});
