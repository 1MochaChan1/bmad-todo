import { Todo } from "@/types/todo";
import clsx from "clsx";

interface TodoItemProps {
  todo: Todo;
  onStatusChange?: (id: string, status: Todo["status"]) => void;
  onDelete?: (id: string) => void;
}

export function TodoItem({ todo, onStatusChange, onDelete }: TodoItemProps) {
  return (
    <div className="card">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3
            className={clsx(
              "font-semibold text-lg mb-2",
              todo.status === "done" && "line-through opacity-60"
            )}
          >
            {todo.title}
          </h3>
          
          {todo.description && (
            <p className="muted mb-3 text-sm leading-relaxed">
              {todo.description}
            </p>
          )}
          
          <div className="flex items-center gap-3 flex-wrap">
            <span className={clsx(
              "priority-badge",
              todo.priority === "high" && "priority-badge--high",
              todo.priority === "medium" && "priority-badge--medium",
              todo.priority === "low" && "priority-badge--low"
            )}>
              {todo.priority}
            </span>
            
            {todo.dueDate && (
              <span className="text-xs muted">📅 Due: {todo.dueDate}</span>
            )}
            
            <span className={clsx(
              "text-xs px-2 py-1 rounded-full font-medium",
              todo.status === "pending" && "bg-[var(--input)] text-[var(--muted)]",
              todo.status === "doing" && "bg-[var(--secondary)] text-[var(--secondary-foreground)]",
              todo.status === "done" && "bg-[var(--primary)] text-[var(--primary-foreground)]"
            )}>
              {todo.status === "pending" && "📋 Pending"}
              {todo.status === "doing" && "⚡ In Progress"}
              {todo.status === "done" && "✅ Complete"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          <select
            value={todo.status}
            onChange={e => onStatusChange?.(todo.id, e.target.value as Todo["status"])}
            className="status-select text-sm min-w-0"
          >
            <option value="pending">Pending</option>
            <option value="doing">Doing</option>
            <option value="done">Done</option>
          </select>
          
          <button
            className="btn btn-ghost text-xs py-1 px-2 text-red-600 hover:bg-red-50"
            onClick={() => onDelete?.(todo.id)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}