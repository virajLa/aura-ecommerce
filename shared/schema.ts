import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const products = sqliteTable("products", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  price: integer("price").notNull(),
  currency: text("currency").notNull().default("USD"),
  category: text("category").notNull(),
  image: text("image").notNull(),
  description: text("description").notNull(),
  merchant: text("merchant").notNull(),
  rating: integer("rating").notNull(),
  reviews: integer("reviews").notNull(),
  features: text("features").notNull(), // JSON string array
  affiliateLink: text("affiliate_link").notNull(),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

export const insertProductSchema = createInsertSchema(products).pick({
  title: true,
  price: true,
  currency: true,
  category: true,
  image: true,
  description: true,
  merchant: true,
  rating: true,
  reviews: true,
  features: true,
  affiliateLink: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
