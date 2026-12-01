import { getAuthorById, getAllAuthors } from "../db.js";
import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";
//import path from "node:path";

export async function getAuthorsById(req, res) {
  const { authorId } = req.params;

  const author = await getAuthorById(Number(authorId));

  if (!author) {
    throw new CustomNotFoundError("Author not found");
    //res.status(404).sendFile(path.join(import.meta.dirname, "../404.html"));
    // return;
  }

  res.send(`Author Name: ${author.name}`);
}

export async function getAuthorsAll(req, res) {
  const authors = await getAllAuthors();
  res.send(`${authors.map((author) => author.name).join(", ")}`);
}
