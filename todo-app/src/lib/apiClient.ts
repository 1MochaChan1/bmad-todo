import { Todo } from "@/types/todo";

// Treat API_BASE as the FULL resource endpoint (MockAPI collection path), e.g. .../api/bmad-todo
// The user specified: Do not append an extra /todos. So all operations happen directly on this base.
const API_BASE = (process.env.NEXT_PUBLIC_API_BASE ?? "https://68ca81a8430c4476c349c0b7.mockapi.io/api/bmad-todo").replace(/\/$/, "");

function buildUrl(path?: string) {
  if (!path || path === "/" || path === "") return API_BASE; // collection
  return `${API_BASE}${path.startsWith('/') ? path : '/' + path}`;
}

class ApiError extends Error {
  status?: number;
  url: string;
  details?: any;
  constructor(message: string, url: string, status?: number, details?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.url = url;
    this.details = details;
  }
}

async function request<T>(path?: string, init?: RequestInit): Promise<T> {
  const url = buildUrl(path);
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
      ...init,
    });
    const contentType = res.headers.get('content-type') || '';
    let payload: any = undefined;
    if (contentType.includes('application/json')) {
      try { payload = await res.json(); } catch { /* ignore parse */ }
    }
    if (!res.ok) {
      throw new ApiError(`HTTP ${res.status} ${res.statusText}`, url, res.status, payload);
    }
    return (payload as T) ?? (undefined as T);
  } catch (err: any) {
    if (err instanceof ApiError) {
      console.error('API error', err.url, err.status, err.details);
      throw err;
    }
    // Network / CORS / DNS error
    console.error('Network error while requesting', url, err);
    throw new ApiError('Network error (fetch failed)', url, undefined, { original: String(err) });
  }
}

export async function fetchTodos(): Promise<Todo[]> {
  return request<Todo[]>();
}

export async function fetchTodo(id: string): Promise<Todo> {
  return request<Todo>(`/${id}`);
}

export async function createTodo(todo: Omit<Todo, "id" | "createdAt" | "updatedAt" | "completedAt">): Promise<Todo> {
  const now = new Date().toISOString();
  return request<Todo>(undefined, {
    method: "POST",
    body: JSON.stringify({ ...todo, createdAt: now }),
  });
}

export async function updateTodo(id: string, updates: Partial<Todo>): Promise<Todo> {
  // Always fetch existing to send a full document (MockAPI is friendlier with full PUT bodies)
  const existing = await request<Todo>(`/${id}`);
  const merged: Todo = { ...existing, ...updates, updatedAt: new Date().toISOString() } as Todo;
  return request<Todo>(`/${id}`, {
    method: 'PUT',
    body: JSON.stringify(merged),
  });
}

// patchTodo becomes an alias to updateTodo (full-document PUT) to avoid PATCH issues
export async function patchTodo(id: string, updates: Partial<Todo>): Promise<Todo> {
  return updateTodo(id, updates);
}

// Optional connectivity test (not used yet, but available for diagnostics from UI if needed)
export async function pingApi(): Promise<boolean> {
  try {
    await request(undefined, { method: 'GET' });
    return true;
  } catch {
    return false;
  }
}

export async function deleteTodo(id: string): Promise<void> {
  await request(`/${id}`, { method: "DELETE" });
}