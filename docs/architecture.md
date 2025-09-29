# Architecture Document — Todo App (Next.js + shadcn/ui)

## 1. Summary & Goals
- Build a browser-based Todo App MVP with due dates, priority, and status workflow (Pending → Doing → Done).
- Stack: **Next.js App Router**, **TypeScript**, **Tailwind**, **shadcn/ui**, **React Query**, **MockAPI**.
- Aesthetic: calm, minimal, pastel, melancholy.

## 2. System Context
Actors: User (browser) → Next.js frontend (client) → MockAPI REST backend.  
Optional: Next.js serverless proxy under `/api` for backend abstraction.

## 3. High-Level Architecture
- Presentation: Next.js client components using shadcn/ui.
- Data: React Query hooks with optimistic updates.
- Backend: MockAPI REST endpoints.
- Hosting: Vercel with GitHub Actions for CI/CD.

## 4. Data Model
```ts
export type Priority = 'low' | 'medium' | 'high';
export type Status = 'pending' | 'doing' | 'done';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  dueDate?: string; // ISO-8601
  priority: Priority;
  status: Status;
  completedAt?: string | null;
  createdAt: string;
  updatedAt?: string;
}
```

## 5. API Contract (MockAPI)
- `GET /todos`
- `GET /todos/:id`
- `POST /todos`
- `PUT /todos/:id`
- `PATCH /todos/:id`
- `DELETE /todos/:id`

## 6. Frontend File Structure
```
/app
  layout.tsx
  page.tsx
/src
  /components
    ui/ (shadcn primitives)
    TodoItem.tsx
    TodoList.tsx
    TodoForm.tsx
    FilterBar.tsx
  /hooks/useTodos.ts
  /lib/apiClient.ts
  /styles/tokens.ts
  /types/todo.ts
  /utils/date.ts, sort.ts
```

## 7. State & Data Fetching
- `useQuery('todos')` for list.
- `useMutation` for CRUD with optimistic updates.
- Rollback on failure with toast notifications.

## 8. UI & UX
- `TodoForm`: modal with fields (title, desc, dueDate, priority).
- `TodoItem`: shows status, strikethrough for Done, badges.
- `FilterBar`: filter by status, priority, search, sort.
- Undo status via toast.

## 9. Error Handling
- Non-blocking toasts for errors.
- Retry failed requests once.
- Show offline awareness message.

## 10. Deployment
- Vercel deployment.
- GitHub Actions: lint, test, build.

## 11. Roadmap
- Sprint 0: Setup Next.js + Tailwind + shadcn + MockAPI.
- Sprint 1: Core CRUD + filters.
- Sprint 2: UX polish + testing.
- Sprint 3: Deploy + analytics.

## 12. Acceptance Criteria
- CRUD todos functional.
- Status workflow works.
- Done todos strikethrough.
- Filters + sort functional.
- Accessible and responsive.
- Errors handled gracefully.

