import { useBoard } from '../board/BoardContext'
import { CheckIcon, CloseIcon } from './icons'

export function Toast() {
  const { toast, undoDelete, closeToast } = useBoard()
  if (!toast) return null

  return (
    <div className="toast" role="status">
      <span style={{ color: '#A9C48E', display: 'flex' }}><CheckIcon strokeWidth={2.2} /></span>
      <span className="toast-text">{toast.text}</span>
      {toast.undoTaskId !== undefined && (
        <button type="button" className="btn toast-undo" onClick={() => void undoDelete(toast.undoTaskId!)}>
          Undo
        </button>
      )}
      <button type="button" className="btn icon-btn toast-close" aria-label="Dismiss" onClick={closeToast}>
        <CloseIcon size={16} />
      </button>
    </div>
  )
}
