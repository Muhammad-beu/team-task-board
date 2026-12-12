import type { TaskStatus } from '../types'

export interface ColumnInfo {
  id: TaskStatus
  label: string
  note: string
  emptyMessage: string
  /** Column background. */
  bg: string
  /** Icon and count badge color. */
  accent: string
  /** Bar and ring color on the Team and Overview pages. */
  chart: string
}

export const COLUMNS: ColumnInfo[] = [
  {
    id: 'TODO',
    label: 'To Do',
    note: 'Not started yet',
    emptyMessage: 'Add a task with + or drag one back here.',
    bg: '#EFE4CC',
    accent: '#8A5A16',
    chart: '#C9A15E',
  },
  {
    id: 'IN_PROGRESS',
    label: 'In Progress',
    note: 'Someone is working on it',
    emptyMessage: 'Move a task here when work starts.',
    bg: '#E1E8D2',
    accent: '#4E6B30',
    chart: '#7E9C5C',
  },
  {
    id: 'DONE',
    label: 'Done',
    note: 'Finished',
    emptyMessage: 'Finished tasks will appear here.',
    bg: '#D6E2DA',
    accent: '#2A5440',
    chart: '#2E5A45',
  },
]

export function columnLabel(status: TaskStatus): string {
  return COLUMNS.find((c) => c.id === status)?.label ?? ''
}

export function isTaskStatus(value: string | null): value is TaskStatus {
  return COLUMNS.some((c) => c.id === value)
}

/** "42%" style share, or "0%" when there are no tasks. */
export function percent(part: number, total: number): string {
  return total ? `${Math.round((part / total) * 100)}%` : '0%'
}
