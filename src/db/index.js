
import "server-only";
import { drizzle } from "drizzle-orm/libsql";
import { relations } from "./relations";

let instance;

function getDb() {
  if (!instance) {
    const url = process.env.DATABASE_URL;

    if (!url) {
      throw new Error("DATABASE_URL is not configured");
    }

    instance = drizzle({
      connection: { url },
      relations,
    });
  }

  return instance;
}

export const db = new Proxy({}, {
  get(_target, property) {
    const database = getDb();
    const value = database[property];

    return typeof value === "function"
      ? value.bind(database)
      : value;
  },
});
