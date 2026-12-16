import { Router } from "express";
import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";
import * as messageController from "../controllers/messageController.js";

export const indexRouter = Router();

indexRouter.get("/", messageController.getMessages);

//Open message details
indexRouter.get("/messages/:messageId", messageController.getMessageById);

//New message
//crate new message
indexRouter.get("/new", (req, res) => {
  const page = req.app.locals.links.find((link) => link.href === "/new");
  res.render("new", {
    title: page.text,
  });
});
//submit new message
indexRouter.post("/new", messageController.addNewMessage);
