import { Router } from "express";

export const messageRouter = Router();

messageRouter.get("/new", (req, res) => {
  res.render("new", { title: "new message page" });
});
