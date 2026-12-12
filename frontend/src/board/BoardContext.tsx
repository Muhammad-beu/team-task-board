import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { api } from '../api/client'
import type { Board, Member, Task, TaskInput, TaskStatus } from '../types'
import { columnLabel } from './columns'

export interface ToastMessage {
  text: string
  /** Shown for deletes so the user can bring the task back. */
  undoTaskId?: number
}

interface BoardState {
  board: Board | null
  loadError: string | null
  /** The card that was just added, edited or moved gets an orange ring. */
  highlightId: number | null
  toast: ToastMessage | null
  reload: () => Promise<void>
  memberById: (id: string) => Member | undefined
  createTask: (input: TaskInput) => Promise<Task>
  updateTask: (id: number, input: TaskInput) => Promise<Task>
  moveTask: (task: Task, status: TaskStatus) => Promise<void>
  deleteTask: (task: Task) => Promise<void>
  undoDelete: (taskId: number) => Promise<void>
  clearHighlight: () => void
  closeToast: () => void
}

const BoardContext = createContext<BoardState | null>(null)

const TOAST_MS = 5200

/** Loads the board from the API and offers every action the screens need. */
export function BoardProvider({ children }: { children: ReactNode }) {
  const [board, setBoard] = useState<Board | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [highlightId, setHighlightId] = useState<number | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const reload = useCallback(async () => {
    try {
      setBoard(await api.getBoard())
      setLoadError(null)
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load the board.')
    }
  }, [])

  useEffect(() => {
    void reload()
  }, [reload])

  const showToast = useCallback((message: ToastMessage) => {
    window.clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = window.setTimeout(() => setToast(null), TOAST_MS)
  }, [])

  const closeToast = useCallback(() => {
    window.clearTimeout(toastTimer.current)
    setToast(null)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  /** Runs a change, then reloads the board so counts always come from the database. */
  const runAndReload = useCallback(
    async <T,>(change: () => Promise<T>): Promise<T> => {
      try {
        const result = await change()
        await reload()
        return result
      } catch (error) {
        showToast({ text: error instanceof Error ? error.message : 'Something went wrong.' })
        await reload()
        throw error
      }
    },
    [reload, showToast],
  )

  /** Like runAndReload, but the error toast is enough: returns null instead of throwing. */
  const tryChange = useCallback(
    async <T,>(change: () => Promise<T>): Promise<T | true | null> => {
      try {
        return (await runAndReload(change)) ?? true
      } catch {
        return null
      }
    },
    [runAndReload],
  )

  const createTask = useCallback(
    async (input: TaskInput) => {
      const task = await runAndReload(() => api.createTask(input))
      setHighlightId(task.id)
      showToast({ text: `Added “${task.title}” to ${columnLabel(task.status)}` })
      return task
    },
    [runAndReload, showToast],
  )

  const updateTask = useCallback(
    async (id: number, input: TaskInput) => {
      const before = board?.tasks.find((t) => t.id === id)
      const task = await runAndReload(() => api.updateTask(id, input))
      const moved = before && before.status !== task.status
      setHighlightId(task.id)
      showToast({ text: moved ? `Saved and moved to ${columnLabel(task.status)}` : 'Changes saved' })
      return task
    },
    [board, runAndReload, showToast],
  )

  const moveTask = useCallback(
    async (task: Task, status: TaskStatus) => {
      if (task.status === status) return
      // Move the card on screen right away; the reload afterwards confirms it.
      setBoard((current) =>
        current && { ...current, tasks: current.tasks.map((t) => (t.id === task.id ? { ...t, status } : t)) },
      )
      setHighlightId(task.id)
      if (!(await tryChange(() => api.moveTask(task.id, status)))) return
      showToast({ text: `Moved “${task.title}” to ${columnLabel(status)}` })
    },
    [tryChange, showToast],
  )

  const deleteTask = useCallback(
    async (task: Task) => {
      if (!(await tryChange(() => api.deleteTask(task.id)))) return
      setHighlightId(null)
      showToast({ text: `Deleted “${task.title}”`, undoTaskId: task.id })
    },
    [tryChange, showToast],
  )

  const undoDelete = useCallback(
    async (taskId: number) => {
      const task = await tryChange(() => api.restoreTask(taskId))
      if (!task || task === true) return
      setHighlightId(task.id)
      showToast({ text: `Restored “${task.title}”` })
    },
    [tryChange, showToast],
  )

  const memberById = useCallback((id: string) => board?.members.find((m) => m.id === id), [board])
  const clearHighlight = useCallback(() => setHighlightId(null), [])

  const value = useMemo<BoardState>(
    () => ({
      board,
      loadError,
      highlightId,
      toast,
      reload,
      memberById,
      createTask,
      updateTask,
      moveTask,
      deleteTask,
      undoDelete,
      clearHighlight,
      closeToast,
    }),
    [board, loadError, highlightId, toast, reload, memberById, createTask, updateTask, moveTask, deleteTask, undoDelete, clearHighlight, closeToast],
  )

  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>
}

export function useBoard(): BoardState {
  const context = useContext(BoardContext)
  if (!context) throw new Error('useBoard must be used inside <BoardProvider>')
  return context
}
