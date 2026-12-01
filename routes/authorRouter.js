import { Router } from "express";
import path from "node:path";
import {
  getAuthorsById,
  getAuthorsAll,
} from "../controllers/authorController.js";

export const authorRouter = Router();

authorRouter.get("/", getAuthorsAll);

authorRouter.get("/:authorId", getAuthorsById);
