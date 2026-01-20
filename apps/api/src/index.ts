import Fastify from 'fastify';
import cors from '@fastify/cors';
import { TodoService } from './services/todo.service.js'; // Asegúrate de usar .js al final por ESM
import { resourceLimits } from 'node:worker_threads';

const fastify = Fastify({ logger: true });

// Registrar CORS para que cualqueir frontend se conecte y permite los metodos
await fastify.register(cors, { 
  origin: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'], // Permitimos todos los métodos que usamos
  allowedHeaders: ['Content-Type']
});

// 1. Ruta para obtener "todos" los ToDos
fastify.get('/todos', async () => {
  return await TodoService.getAll();
});

// 2. Ruta para crear un ToDo
fastify.post('/todos', async (request, reply) => {
  const { title } = request.body as { title: string };
  
  //Valida que haya un título
  if (!title) {
    return reply.status(400).send({ error: 'El título es obligatorio' });
  }

  const result = await TodoService.create(title);
  return result;
});

//Marcar como completado-pendiente
fastify.patch('/todos/:id', async (request, reply) => {
try {
  const { id } = request.params as { id: string };
  const { completed, title } = request.body as { completed: boolean, title?: string };
  const result = await TodoService.update(
    Number(id),
    completed ?? undefined,
    title ?? undefined
);

 return result;
} catch (error) {
    fastify.log.error(error);
    reply.status(500).send({ error: 'Error al actualizar el todo' });
}
});

//Eliminar tarea
fastify.delete('/todos/:id', async (request) => {
  const { id } = request.params as { id: string };
  return await TodoService.delete(Number(id));
});

const start = async () => {
  try {
    // Escuchamos en el puerto 3000
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log("🚀 API lista y conectada a la base de datos");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();