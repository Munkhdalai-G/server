import fs from "node:fs/promises";
import { Book } from "./types.js";

export async function writeBooks(books: Book[]) {
  try {
    await fs.writeFile("./books.json", JSON.stringify(books));
  } catch (err) {
    console.log(err);
  }
}
