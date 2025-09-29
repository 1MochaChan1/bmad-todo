import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchTodos,
  fetchTodo,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo,
} from '@/lib/apiClient';
import { Todo } from '@/types/todo';

export function useTodos() {
  const queryClient = useQueryClient();

  // Fetch all todos
  const todosQuery = useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });

  // Create todo
  const create = useMutation({
    mutationFn: createTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  // Update todo
  const update = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Todo> }) => updateTodo(id, updates),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  // Patch / update with optimistic UI
  const patch = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Todo> }) => patchTodo(id, updates),
    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({ queryKey: ['todos'] });
      const previous = queryClient.getQueryData<Todo[]>(['todos']);
      if (previous) {
        queryClient.setQueryData<Todo[]>(['todos'], previous.map(t => t.id === id ? { ...t, ...updates } : t));
      }
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(['todos'], ctx.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    }
  });

  // Delete todo
  const remove = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  return {
    todosQuery,
    create,
    update,
    patch,
    remove,
  };
}