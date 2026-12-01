import { Router } from "express";
import { getBooksById, getBooksAll } from "../controllers/booksController.js";

export const bookRouter = Router();

bookRouter.get("/", getBooksAll);
bookRouter.get("/:bookId", getBooksById);
