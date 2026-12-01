const authors = [
  { id: 1, name: "Bryan" },
  { id: 2, name: "Christian" },
  { id: 3, name: "Jason" },
];

const books = [
  { bookid: 1, authorid: 3, name: "Things Fall Apart" },
  { bookid: 2, authorid: 2, name: "Dune" },
  { bookid: 3, authorid: 1, name: "A Song of ice and Fire" },
];

export async function getAllAuthors() {
  return authors;
}

export async function getAuthorById(authorId) {
  return authors.find((author) => {
    return author.id === authorId;
  });
}

export async function getBookByBookId(bookId) {
  return books.find((book) => {
    return book.bookid === bookId;
  });
}
export async function getBookByAuthor(authorId) {
  return books.find((book) => book.authorid == authorId);
}
export async function getAllBooks() {
  return books;
}

//export { getAuthorById };
