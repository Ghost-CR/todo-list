import { pgTable, serial, text, boolean, timestamp } from 'drizzle-orm/pg-core';

//Estructura de la tabla de la DB
export const todos = pgTable('todos', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  completed: boolean('completed').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export { drizzle } from 'drizzle-orm/node-postgres';
export { eq } from 'drizzle-orm';
export type { NodePgDatabase } from 'drizzle-orm/node-postgres';