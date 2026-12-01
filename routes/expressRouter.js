import { Router } from "express";
import path from "node:path";

export const expressRouter = Router();

const pages = {
  "/": "index.html",
  "/about": "about.html",
  "/contact-me": "contact-me.html",
};

expressRouter.get("/", (req, res) => {
  res.send("Home");
});
