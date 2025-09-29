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