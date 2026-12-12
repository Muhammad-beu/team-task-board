import { useCallback, useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useBoard } from '../board/BoardContext'
import { columnLabel } from '../board/columns'
import { useBoardLinks } from '../board/useBoardLinks'
import { ColumnPicker } from '../components/ColumnPicker'
import { CloseIcon, TrashIcon } from '../components/icons'
import { PersonPicker } from '../components/PersonPicker'
import { useEscapeKey } from '../components/useEscapeKey'
import type { Board, Task, TaskStatus } from '../types'
import { DeleteDialog } from './DeleteDialog'

/** Side panel for editing a task, shown at /board/task/:taskId. */
export function EditTaskDrawer({ board }: { board: Board }) {
  const { taskId } = useParams()
  const links = useBoardLinks()
  const task = board.tasks.find((t) => String(t.id) === taskId)

  if (!task) return <Navigate to={links.board} replace />
  // key: start a fresh form when a different task is opened.
  return <EditTaskForm key={task.id} task={task} board={board} />
}

function EditTaskForm({ task, board }: { task: Task; board: Board }) {
  const { updateTask, deleteTask } = useBoard()
  const links = useBoardLinks()
  const navigate = useNavigate()

  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [memberId, setMemberId] = useState(task.memberId)
  const [status, setStatus] = useState<TaskStatus>(task.status)
  const [showError, setShowError] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [saving, setSaving] = useState(false)

  const close = useCallback(() => navigate(links.board), [navigate, links.board])
  useEscapeKey(close, !confirmingDelete)

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim()) {
      setShowError(true)
      return
    }
    setSaving(true)
    try {
      await updateTask(task.id, { title, description, memberId, status })
      close()
    } catch {
      setSaving(false)
    }
  }

  const confirmDelete = async () => {
    close()
    await deleteTask(task)
  }

  return (
    <>
      <div className="scrim" aria-hidden="true" onMouseDown={close} />
      <form className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" onSubmit={save} noValidate>
        <div className="drawer-head">
          <div>
            <div className="eyebrow">Task · #{task.id}</div>
            <h2 id="drawer-title" className="drawer-title">Edit task</h2>
          </div>
          <button type="button" className="btn icon-btn close-btn" aria-label="Close" onClick={close}>
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="form-row">
          <label htmlFor="edit-task-title" className="form-label">Title</label>
          <input
            id="edit-task-title"
            className={showError ? 'field invalid' : 'field'}
            type="text"
            maxLength={200}
            value={title}
            aria-invalid={showError}
            onChange={(e) => {
              setTitle(e.target.value)
              if (e.target.value.trim()) setShowError(false)
            }}
          />
          {showError && <span className="field-error">A task needs a title.</span>}
        </div>

        <div className="form-row">
          <label htmlFor="edit-task-desc" className="form-label">Description</label>
          <textarea
            id="edit-task-desc"
            className="field"
            rows={4}
            maxLength={2000}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-row picker">
          <span className="form-label">Person</span>
          <PersonPicker members={board.members} selectedId={memberId} onSelect={setMemberId} grid />
        </div>

        <div className="form-row picker">
          <span className="form-label">Column</span>
          <ColumnPicker selected={status} onSelect={setStatus} />
          {status !== task.status && (
            <span className="field-note">
              Will move from {columnLabel(task.status)} to {columnLabel(status)} when you save.
            </span>
          )}
        </div>

        <div className="drawer-actions">
          <button type="button" className="btn btn-danger-outline" onClick={() => setConfirmingDelete(true)}>
            <TrashIcon size={17} strokeWidth={1.9} />
            Delete
          </button>
          <button type="button" className="btn push" onClick={close}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>

      {confirmingDelete && (
        <DeleteDialog
          title={task.title}
          onCancel={() => setConfirmingDelete(false)}
          onConfirm={() => void confirmDelete()}
        />
      )}
    </>
  )
}
