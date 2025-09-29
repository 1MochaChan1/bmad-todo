---
title: Core Todo CRUD & Workflow
status: draft
epic: core

## User Story
As a user, I want to create, view, update, and delete todo items with titles, descriptions, due dates, priorities, and status (Pending, Doing, Done), so I can efficiently manage my daily tasks.

<!-- Validation: User story is clear, actionable, and directly maps to core requirements. -->

## Acceptance Criteria
1. I can add a new todo with title, optional description, due date, and priority (low/medium/high).
2. I can view a list of all todos, with clear indication of status and priority.
3. I can update any todo’s details and change its status (Pending → Doing → Done).
4. When a todo is marked as Done, it appears with a strikethrough.
5. I can delete any todo.
6. I can filter and sort todos by status, priority, or due date.
7. All changes are persisted via MockAPI and reflected in the UI within 200ms.
8. The interface is clean, minimal, accessible (keyboard/screen reader), and responsive on mobile/desktop.
9. Errors (e.g., network issues) are shown as non-blocking toasts, with retry and offline awareness.
10. Undo for status changes is available via toast.

<!-- Validation:
* Acceptance criteria are specific, testable, and map to requirements in PRD and architecture.
* Criteria 1-5: CRUD and workflow are covered.
* Criteria 6: Filtering/sorting is included.
* Criteria 7: Performance and persistence are measurable.
* Criteria 8: Usability, accessibility, and responsiveness are explicit.
* Criteria 9-10: Error handling and undo are clear and actionable.
* No ambiguity or missing core requirements detected.
-->

## Technical Notes
- Use Next.js App Router, TypeScript, Tailwind, shadcn/ui, React Query.
- Data model and API contract as per architecture doc.
- Optimistic UI updates with rollback on failure.
- Organize code as per suggested frontend file structure.

<!-- Validation: Technical notes are aligned with architecture and provide clear implementation guidance. -->