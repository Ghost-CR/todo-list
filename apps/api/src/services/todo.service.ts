import { db } from '../lib/db.js';
import { todos, eq } from '@todo/db/schema';

export const TodoService = {
  async getAll() {
    return await db.select().from(todos);
  },
  
  async create(title: string) {
    return await db.insert(todos).values({ title }).returning();
  },

  update: async (id: number, completed?: boolean, title?: string) => {
    const updateData: any = {} //objeto de actualización
    //Solo se añade el objeto que venga definido
    if (completed !== undefined) updateData.completed = completed;
    if (title !== undefined) updateData.title = title;

    return await db
      .update(todos)
      .set(updateData)
      .where(eq(todos.id, id))
      .returning();
  },

  delete: async (id: number) => {
    return await db.delete(todos)
      .where(eq(todos.id, id))
      .returning();
  }
};