import type { Member } from '../types'
import { Avatar } from './Avatar'

interface PersonPickerProps {
  members: Member[]
  selectedId: string
  onSelect: (memberId: string) => void
  /** Two-by-two grid (edit drawer) instead of one row (new task modal). */
  grid?: boolean
}

export function PersonPicker({ members, selectedId, onSelect, grid = false }: PersonPickerProps) {
  return (
    <div className={grid ? 'people-picker grid' : 'people-picker'}>
      {members.map((member) => (
        <button
          key={member.id}
          type="button"
          className="btn person-chip"
          aria-pressed={member.id === selectedId}
          aria-label={member.name}
          onClick={() => onSelect(member.id)}
        >
          <Avatar member={member} size={grid ? 30 : 28} fontSize={grid ? 11 : 10.5} />
          <span>{member.firstName}</span>
        </button>
      ))}
    </div>
  )
}
