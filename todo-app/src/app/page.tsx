"use client";
import { useState } from "react";
import { useTodos } from "@/hooks/useTodos";
import { TodoList } from "@/components/TodoList";
import { TodoForm } from "@/components/TodoForm";
import { Todo } from "@/types/todo";

export default function HomePage() {
  const { todosQuery, create, patch, remove } = useTodos();
  const [showForm, setShowForm] = useState(false);

  function handleAdd(todo: Omit<Todo, "id" | "createdAt" | "updatedAt" | "completedAt">) {
    create.mutate(todo, { onSuccess: () => setShowForm(false) });
  }

  function handleStatusChange(id: string, status: Todo["status"]) {
    patch.mutate({ id, updates: { status } });
  }

  function handleDelete(id: string) {
    remove.mutate(id);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-indigo-50 to-teal-50">
      <div className="container">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl">✨</span>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-rose-500 to-teal-500">
              Pastel Tasks
            </h1>
          </div>
          <p className="muted">Organize your life with bubbly, delightful simplicity</p>
        </header>

        <div className="flex gap-4 justify-center mb-8">
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(s => !s)}
          >
            {showForm ? '✕ Close' : '+ Add Todo'}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => todosQuery.refetch()}
            disabled={todosQuery.isFetching}
          >
            {todosQuery.isFetching ? '🔄 Refreshing…' : '🔄 Refresh'}
          </button>
        </div>

        {showForm && (
          <div className="card card--elevated mb-8">
            <TodoForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {todosQuery.isLoading && (
          <div className="card">
            <div className="skeleton h-6 w-32 mb-4"></div>
            <div className="skeleton h-4 w-full mb-2"></div>
            <div className="skeleton h-4 w-3/4"></div>
          </div>
        )}

        {todosQuery.isError && (
          <div className="card" style={{ borderColor: 'var(--accent)' }} suppressHydrationWarning>
            <div style={{ color: 'var(--accent)' }} className="font-medium mb-2">
              Failed to load todos
            </div>
            <pre className="muted text-xs whitespace-pre-wrap">
              {(todosQuery.error as any)?.message}
            </pre>
          </div>
        )}

        {todosQuery.data && (
          <div className="todo-list">
            <TodoList
              todos={todosQuery.data}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          </div>
        )}
      </div>
    </main>
  );
}
