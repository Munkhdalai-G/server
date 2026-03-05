import fs from "node:fs/promises";

export async function readBooks() {
  const data = await fs.readFile("./books.json", "utf-8");
  return JSON.parse(data);
}
