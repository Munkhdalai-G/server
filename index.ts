import express, { Request, response, Response } from "express";
import { readBooks } from "./read-books.js";
import { writeBooks } from "./write-books.js";


const server = express();
const port = 3000;

server.use(express.json()); // body parser

server.get("/books/:id", async (req: Request, res: Response) => {
  try {
    const books = await readBooks();
    const { id } = req.params;

    const book = books.find((book: any) => String(book.id) === id);

    res.status(200).json({ message: "success", book });
  } catch (error) {
    res.status(500).json({ message: "failed to read books" });
  }
});
server.post("/books", async (req: Request, res: Response) => {
  const { title, author } = req.body;

  const books = await readBooks();

  const newBook = {
    id: new Date(),
    title,
    author,
  };

  const updatedBooks = [...books, newBook];

  await writeBooks(updatedBooks);

  res.status(200).json({ message: "success", book: updatedBooks });
});

server.get("/books", async (req: Request, res: Response) => {
  try {
    const books = await readBooks();

    res.status(200).json({
      message: "success",
      books,
    });
  } catch (error) {
    res.status(500).json({
      message: "failed",
      books: [],
    });
  }
});
server.patch("/books", async (req: Request, res: Response) => {
  
const newUpdateBook = ()=>{return }
  

 

  await writeBooks();

  res.status(200).json({ message: "success", book: });
});
server.delete("/books", async (req: Request, res: Response) => {
  


  await writeBooks();

  res.status(200).json({ message: "success", book: });
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
