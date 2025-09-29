import { useState } from "react";
import { Todo, Priority, Status } from "@/types/todo";

interface TodoFormProps {
  initial?: Partial<Todo>;
  onSubmit: (todo: Omit<Todo, "id" | "createdAt" | "updatedAt" | "completedAt">) => void;
  onCancel?: () => void;
}

const priorities: Priority[] = ["low", "medium", "high"];
const statuses: Status[] = ["pending", "doing", "done"];

export function TodoForm({ initial = {}, onSubmit, onCancel }: TodoFormProps) {
  const [title, setTitle] = useState(initial.title || "");
  const [description, setDescription] = useState(initial.description || "");
  const [dueDate, setDueDate] = useState(initial.dueDate || "");
  const [priority, setPriority] = useState<Priority>(initial.priority || "medium");
  const [status, setStatus] = useState<Status>(initial.status || "pending");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, description, dueDate, priority, status });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-medium mb-2">✏️ Task Title</label>
        <input
          className="w-full"
          placeholder="What needs to be done?"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
      </div>
      
      <div>
        <label className="block font-medium mb-2">📝 Description</label>
        <textarea
          className="w-full min-h-[80px] resize-y"
          placeholder="Add more details about this task..."
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block font-medium mb-2">📅 Due Date</label>
          <input
            type="date"
            className="w-full"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </div>
        
        <div>
          <label className="block font-medium mb-2">🎯 Priority</label>
          <select
            className="status-select select-full"
            value={priority}
            onChange={e => setPriority(e.target.value as Priority)}
          >
            {priorities.map(p => (
              <option key={p} value={p} className="capitalize">{p}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block font-medium mb-2">📋 Status</label>
          <select
            className="status-select select-full"
            value={status}
            onChange={e => setStatus(e.target.value as Status)}
          >
            {statuses.map(s => (
              <option key={s} value={s} className="capitalize">{s}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="flex gap-3 justify-end pt-4">
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            ❌ Cancel
          </button>
        )}
        <button type="submit" className="btn btn-success">
          💾 Save Task
        </button>
      </div>
    </form>
  );
}