import { COLUMNS } from '../board/columns'
import type { TaskStatus } from '../types'

interface ColumnPickerProps {
  selected: TaskStatus
  onSelect: (status: TaskStatus) => void
}

/** Three-way switch: To Do / In Progress / Done. */
export function ColumnPicker({ selected, onSelect }: ColumnPickerProps) {
  return (
    <div className="segmented">
      {COLUMNS.map((column) => (
        <button
          key={column.id}
          type="button"
          className="btn segment"
          aria-pressed={column.id === selected}
          onClick={() => onSelect(column.id)}
        >
          {column.label}
        </button>
      ))}
    </div>
  )
}
