import { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onStatusChange?: (id: string, status: Todo["status"]) => void;
  onDelete?: (id: string) => void;
}

export function TodoList({ todos, onStatusChange, onDelete }: TodoListProps) {
  if (!todos.length) {
    return (
      <div className="card text-center">
        <div className="text-6xl mb-4">📝</div>
        <div className="muted">No todos yet! Create your first task to get started.</div>
      </div>
    );
  }
  
  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}