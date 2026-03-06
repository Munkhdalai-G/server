import fs from "node:fs/promises";
import { Book } from "./types.js";

export async function writeBooks(books: Book[]) {
  try {
    await fs.writeFile("./a.txt", JSON.stringify(books));
  } catch (err) {
    console.log(err);
  }
}
