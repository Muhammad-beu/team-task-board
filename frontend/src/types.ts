/** The three board columns. Same names as the Java TaskStatus enum. */
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE'

export interface Member {
  id: string
  name: string
  firstName: string
  initials: string
  role: string
  avatarBg: string
  avatarInk: string
}

export interface Task {
  id: number
  title: string
  description: string
  memberId: string
  status: TaskStatus
  createdAt: string
  updatedAt: string
}

export interface BoardSummary {
  total: number
  byStatus: Record<TaskStatus, number>
  byMember: Record<string, Record<TaskStatus, number>>
}

export interface Board {
  members: Member[]
  tasks: Task[]
  summary: BoardSummary
  lastSavedAt: string | null
}

/** What the add and edit forms send to the API. */
export interface TaskInput {
  title: string
  description: string
  memberId: string
  status: TaskStatus
}
