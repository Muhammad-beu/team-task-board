import type { Board, Task, TaskInput, TaskStatus } from '../types'

// Empty in development (Vite proxies /api) and on Vercel (vercel.json rewrites /api).
const API_BASE = import.meta.env.VITE_API_URL ?? ''

/** An error from the API, with the message the backend sent. */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(API_BASE + path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  if (!response.ok) {
    throw new ApiError(response.status, await readErrorMessage(response))
  }
  return response.status === 204 ? (undefined as T) : response.json()
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const problem = await response.json()
    const fieldMessage = problem.errors && Object.values(problem.errors)[0]
    return String(fieldMessage || problem.detail || response.statusText)
  } catch {
    return `Request failed (${response.status})`
  }
}

export const api = {
  getBoard: () => request<Board>('/api/board'),

  createTask: (input: TaskInput) =>
    request<Task>('/api/tasks', { method: 'POST', body: JSON.stringify(input) }),

  updateTask: (id: number, input: TaskInput) =>
    request<Task>(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(input) }),

  moveTask: (id: number, status: TaskStatus) =>
    request<Task>(`/api/tasks/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  deleteTask: (id: number) => request<void>(`/api/tasks/${id}`, { method: 'DELETE' }),

  restoreTask: (id: number) => request<Task>(`/api/tasks/${id}/restore`, { method: 'POST' }),
}
