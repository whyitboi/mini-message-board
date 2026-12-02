import { Router } from "express";
import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";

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
  });
});

//Open message details
indexRouter.get("/messages/:messageId", (req, res) => {
  const message = messages[Number(req.params.messageId)];
  if (!message) throw new CustomNotFoundError("Message not found");
  res.render("message", { title: "Message details", message: message });
});

//New message
//crate new message
indexRouter.get("/new", (req, res) => {
  const page = req.app.locals.links.find((link) => link.href === "/new");
  res.render("new", {
    title: page.text,
    messages: messages,
  });
});
//submit new message
indexRouter.post("/new", (req, res) => {
  const fullName = req.body.name;
  const msg = req.body.message;
  messages.push({ user: fullName, text: msg, added: new Date() });
  res.redirect("/");
});
