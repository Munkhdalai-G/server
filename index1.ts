// import express from "express";
// import type { Request, Response } from "express";
// import { readBooks } from "./read-books.js";

// const server = express();
// const port = "3000";
// const token = "1";

// server.use(express.json()); //body parser

// server.get("/books/:id", (req, res) => {
//   const { id } = req.params;
//   const book = books.find((book) => String(book.id) === String(id));
//   res.status(200).send(book);
// });

// server.get("/books", async (req: Request, res: Response) => {
//   const books = await readBooks();
//   if (!books) {
//     return res.status(500).json({ message: "failed", books: [] });
//   }

//   const parsedBooks = JSON.parse(books);
//   res.status(200).json({ message: "success", books: parsedBooks });
// });
// // server.post("/books", async (req: Request, res: Response) => {
// //   const books = await readBooks();
// //   if (!books) {
// //     return res.status(500).json({ message: "failed", books: [] });
// //   }

// //   const parsedBooks = JSON.parse(books);
// //   const newParsedBooksId = parsedBooks.length + 1;

// //   const newParsedBooks = { id: newParsedBooksId, title: {}, author: {} };
// //   res.status(200).json({ message: "success", books: parsedBooks });
// // });
// server.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });
