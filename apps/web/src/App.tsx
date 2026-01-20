import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useState } from 'react';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const API_URL = 'http://localhost:3000/todos';

function App() {
  const queryClient = useQueryClient();
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  // 1. Obtener tareas
  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await fetch(API_URL);
      return res.json();
    },
  });

  // 2. Mutación: Crear
  const createMutation = useMutation({
    mutationFn: (title: string) => 
      fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      setNewTodo('');
    },
  });

  // 3. Mutación: Actualizar estado (PATCH)
  const toggleMutation = useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed }),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  //4. Mutación para guardar el nombre editado
  const updateTitleMutation = useMutation({
  mutationFn: ({ id, title }: { id: number; title: string }) =>
    fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] });
    setEditingId(null);
  },
});

  // 5. Mutación: Borrar (DELETE)
  const deleteMutation = useMutation({
    mutationFn: (id: number) =>
      fetch(`${API_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) createMutation.mutate(newTodo);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8 flex flex-col items-center">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-black mb-8 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
          MONOREPO TODO
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="¿Qué hay que hacer?"
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          />
          <button className="bg-cyan-600 hover:bg-cyan-500 p-3 rounded-xl transition-all shadow-lg shadow-cyan-900/20 active:scale-95">
            <Plus size={24} />
          </button>
        </form>

        {isLoading ? (
          <div className="text-center py-10 animate-pulse text-slate-500">Sincronizando con PostgreSQL...</div>
        ) : (
          <div className="space-y-3">
            {todos?.map((todo) => (
              <div key={todo.id} className="group flex items-center gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                <button onClick={() => toggleMutation.mutate({ id: todo.id, completed: !todo.completed })}>
                  {todo.completed ? <CheckCircle2 className="text-cyan-400" /> : <Circle className="text-slate-600" />}
                </button>
                
                {editingId === todo.id ? (
                  <input
                    autoFocus
                    className="flex-1 bg-slate-800 border-none outline-none rounded px-2 text-slate-200"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={() => updateTitleMutation.mutate({ id: todo.id, title: editValue })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') updateTitleMutation.mutate({ id: todo.id, title: editValue });
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                  />
                ) : (
                  <span 
                    className={`flex-1 cursor-pointer ${todo.completed ? 'line-through text-slate-600' : 'text-slate-200'}`}
                    onDoubleClick={() => {
                      setEditingId(todo.id);
                      setEditValue(todo.title);
                    }}
                  >
                    {todo.title}
                  </span>
                )}

                <button 
                  onClick={() => { if(confirm('¿Borrar tarea?')) deleteMutation.mutate(todo.id) }}
                  className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;