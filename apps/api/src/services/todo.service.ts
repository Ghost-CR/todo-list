import { db } from '../lib/db.js';
import { todos, eq } from '@todo/db/schema';

//Trae todas las tareas de la DB
export const TodoService = {
  async getAll() {
    return await db.select().from(todos);
  },
  
  //Crea una nueva tarea
  async create(title: string) {
    return await db.insert(todos).values({ title }).returning();
  },

  //Actualiza una tarea existente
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

  //Elimina una tarea existente
  delete: async (id: number) => {
    return await db.delete(todos)
      .where(eq(todos.id, id))
      .returning();
  }
};