import { getAllBooks, getBookByBookId, getAllAuthors } from "../db.js";
import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";
//import path from "node:path";

export async function getBooksById(req, res) {
  const { bookId } = req.params;
  const book = await getBookByBookId(Number(bookId));

  if (!book) {
    throw new CustomNotFoundError("Book not found");
  }
  res.send(`Book Name: ${book.name}`);
}

export async function getBooksAll(req, res) {
  const books = await getAllBooks();
  const authors = await getAllAuthors();
  if (books.length === 0) throw new CustomNotFoundError("No books found");

  const bookLine = books.map((book) => {
    const author = authors.find((a) => a.id === book.authorid);
    return `${book.name} written by ${author ? author.name : "unkown author"}`;
  });
  res.send(bookLine.join(", "));
}
