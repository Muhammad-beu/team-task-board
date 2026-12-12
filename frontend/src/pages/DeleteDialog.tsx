import { TrashIcon } from '../components/icons'
import { useEscapeKey } from '../components/useEscapeKey'

interface DeleteDialogProps {
  title: string
  onCancel: () => void
  onConfirm: () => void
}

/** "Delete this task?" confirmation, so nobody loses a task by accident. */
export function DeleteDialog({ title, onCancel, onConfirm }: DeleteDialogProps) {
  useEscapeKey(onCancel)

  return (
    <div className="scrim center dark" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="confirm" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-text">
        <div className="blob-icon confirm-icon"><TrashIcon size={22} strokeWidth={1.9} /></div>
        <h2 id="delete-title" className="confirm-title">Delete this task?</h2>
        <p id="delete-text" className="confirm-text">
          “{title}” will be removed from the board. You can undo it right after.
        </p>
        <div className="confirm-actions">
          <button type="button" className="btn" onClick={onCancel} autoFocus>Keep it</button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>Delete task</button>
        </div>
      </div>
    </div>
  )
}
