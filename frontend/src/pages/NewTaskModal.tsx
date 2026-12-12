import { useCallback, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useBoard } from '../board/BoardContext'
import { isTaskStatus } from '../board/columns'
import { useBoardLinks } from '../board/useBoardLinks'
import { ColumnPicker } from '../components/ColumnPicker'
import { AlertIcon, CloseIcon, PlusIcon, SeedIcon } from '../components/icons'
import { PersonPicker } from '../components/PersonPicker'
import { useEscapeKey } from '../components/useEscapeKey'
import type { Board, TaskStatus } from '../types'

/** "Add a new task" dialog, shown at /board/new. */
export function NewTaskModal({ board }: { board: Board }) {
  const { createTask } = useBoard()
  const links = useBoardLinks()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const startColumn = searchParams.get('column')
  const startPerson = board.members.find((m) => m.id === links.person)?.id ?? board.members[0]?.id ?? ''

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [memberId, setMemberId] = useState(startPerson)
  const [status, setStatus] = useState<TaskStatus>(isTaskStatus(startColumn) ? startColumn : 'TODO')
  const [showError, setShowError] = useState(false)
  const [saving, setSaving] = useState(false)

  const close = useCallback(() => navigate(links.board), [navigate, links.board])
  useEscapeKey(close)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim()) {
      setShowError(true)
      return
    }
    setSaving(true)
    try {
      await createTask({ title, description, memberId, status })
      close()
    } catch {
      setSaving(false) // the error toast explains what went wrong
    }
  }

  return (
    <div className="scrim center" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <form className="modal" role="dialog" aria-modal="true" aria-labelledby="new-title" onSubmit={submit} noValidate>
        <div className="modal-head">
          <div className="blob-icon modal-icon"><SeedIcon size={22} strokeWidth={1.8} /></div>
          <div>
            <h2 id="new-title" className="modal-title">Add a new task</h2>
            <p className="modal-sub">It appears on the board right away.</p>
          </div>
          <button type="button" className="btn icon-btn close-btn" aria-label="Close" onClick={close}>
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="form-row">
          <label htmlFor="new-task-title" className="form-label">Title <span className="required">*</span></label>
          <input
            id="new-task-title"
            className={showError ? 'field invalid' : 'field'}
            type="text"
            placeholder="e.g. Prepare demo slides"
            maxLength={200}
            autoFocus
            value={title}
            aria-invalid={showError}
            aria-describedby={showError ? 'new-task-title-error' : undefined}
            onChange={(e) => {
              setTitle(e.target.value)
              if (e.target.value.trim()) setShowError(false)
            }}
          />
          {showError && (
            <span id="new-task-title-error" className="field-error">
              <AlertIcon size={15} />
              Give the task a title so the team knows what it is.
            </span>
          )}
        </div>

        <div className="form-row">
          <label htmlFor="new-task-desc" className="form-label">Description</label>
          <textarea
            id="new-task-desc"
            className="field"
            rows={3}
            maxLength={2000}
            placeholder="What does done look like?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-row picker">
          <span className="form-label">Who's on it?</span>
          <PersonPicker members={board.members} selectedId={memberId} onSelect={setMemberId} />
        </div>

        <div className="form-row picker">
          <span className="form-label">Start in</span>
          <ColumnPicker selected={status} onSelect={setStatus} />
        </div>

        <div className="modal-actions">
          <button type="button" className="btn" onClick={close}>Cancel</button>
          <button type="submit" className="btn btn-primary" style={{ paddingLeft: 16 }} disabled={saving}>
            <PlusIcon />
            {saving ? 'Adding…' : 'Add task'}
          </button>
        </div>
      </form>
    </div>
  )
}
