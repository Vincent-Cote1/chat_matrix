import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { user } from "./auth-schema.js";

// export const postsTable = sqliteTable("posts", {
//   id: integer().primaryKey({ autoIncrement: true }),
//   title: text().notNull(),
// });

export const messagesTable = sqliteTable("messages", {
  id: integer().primaryKey({ autoIncrement: true }),
  text: text().notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  createdAt: integer("created_at", { mode: "timestamp" }).default(
    sql`(CURRENT_TIMESTAMP)`,
  ),
});

export const matrixConnection = sqliteTable("MatrixConnection", {
  id: integer().primaryKey({ autoIncrement: true }),
  matrixUserId: text().notNull(),
  accessToken: text().notNull(),
  roomID: text().notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).default(
    sql`(CURRENT_TIMESTAMP)`,
  ),
});
