import { Link } from 'react-router-dom'
import { COLUMNS } from '../board/columns'
import type { Member, Task, TaskStatus } from '../types'
import { Avatar } from './Avatar'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'

interface TaskCardProps {
  task: Task
  member: Member | undefined
  href: string
  highlighted: boolean
  dragging: boolean
  onMove: (status: TaskStatus) => void
  onDragStart: () => void
  onDragEnd: () => void
}

export function TaskCard({ task, member, href, highlighted, dragging, onMove, onDragStart, onDragEnd }: TaskCardProps) {
  const index = COLUMNS.findIndex((c) => c.id === task.status)
  const previous = COLUMNS[index - 1]
  const next = COLUMNS[index + 1]
  const classes = ['card', highlighted && 'highlight', dragging && 'dragging'].filter(Boolean).join(' ')

  return (
    <article
      className={classes}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = 'move'
        event.dataTransfer.setData('text/plain', String(task.id))
        onDragStart()
      }}
      onDragEnd={onDragEnd}
    >
      <Link to={href} className="card-title">
        {task.title}
      </Link>
      <p className={task.description ? 'card-desc' : 'card-desc placeholder'}>
        {task.description || 'No description yet.'}
      </p>
      <div className="card-foot">
        {member && <Avatar member={member} />}
        <span className="card-person">{member?.firstName ?? 'Unknown'}</span>
        <div className="card-arrows">
          <button
            type="button"
            className="btn icon-btn arrow-btn"
            disabled={!previous}
            aria-label={previous ? `Move “${task.title}” to ${previous.label}` : 'Already in the first column'}
            onClick={() => previous && onMove(previous.id)}
          >
            <ChevronLeftIcon size={16} />
          </button>
          <button
            type="button"
            className="btn icon-btn arrow-btn"
            disabled={!next}
            aria-label={next ? `Move “${task.title}” to ${next.label}` : 'Already in the last column'}
            onClick={() => next && onMove(next.id)}
          >
            <ChevronRightIcon size={16} />
          </button>
        </div>
      </div>
    </article>
  )
}
