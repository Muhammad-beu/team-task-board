import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ColumnInfo } from '../board/columns'
import type { Member, Task, TaskStatus } from '../types'
import { ColumnIcon, EmptyPlantIcon, PlusIcon } from './icons'
import { TaskCard } from './TaskCard'

interface BoardColumnProps {
  column: ColumnInfo
  /** Cards to show (after the person filter). */
  tasks: Task[]
  /** All tasks in this column, from the database count. */
  count: number
  filteredMember: Member | undefined
  highlightId: number | null
  draggingId: number | null
  memberById: (id: string) => Member | undefined
  taskHref: (id: number) => string
  addHref: string
  onMove: (task: Task, status: TaskStatus) => void
  onDragStart: (taskId: number) => void
  onDragEnd: () => void
  onDropTask: (status: TaskStatus) => void
}

export function BoardColumn(props: BoardColumnProps) {
  const { column, tasks, count, filteredMember, highlightId, draggingId } = props
  const [dragOver, setDragOver] = useState(false)

  const note = filteredMember
    ? `Showing ${tasks.length} of ${count} · ${filteredMember.firstName}`
    : column.note
  const emptyTitle = filteredMember && count > 0 ? `Nothing for ${filteredMember.firstName} here` : 'Nothing here yet'

  return (
    <section
      className="column"
      aria-label={column.label}
      style={{ background: column.bg, borderColor: dragOver ? column.accent : 'transparent' }}
      onDragOver={(event) => {
        event.preventDefault()
        if (!dragOver) setDragOver(true)
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragOver(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        setDragOver(false)
        props.onDropTask(column.id)
      }}
    >
      <div className="column-head">
        <div className="blob-icon column-icon" style={{ color: column.accent }}>
          <ColumnIcon status={column.id} size={20} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="column-title-row">
            <h2 className="column-title">{column.label}</h2>
            <span className="column-count" style={{ background: column.accent }} aria-label={`${count} tasks in ${column.label}`}>
              {count}
            </span>
          </div>
          <div className="column-note">{note}</div>
        </div>
        <Link to={props.addHref} className="btn icon-btn" aria-label={`Add a task to ${column.label}`}>
          <PlusIcon />
        </Link>
      </div>

      <div className="column-body scroll">
        {tasks.length === 0 && (
          <div className="empty">
            <EmptyPlantIcon />
            <div className="empty-title">{emptyTitle}</div>
            <div className="empty-msg">{column.emptyMessage}</div>
          </div>
        )}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            member={props.memberById(task.memberId)}
            href={props.taskHref(task.id)}
            highlighted={task.id === highlightId}
            dragging={task.id === draggingId}
            onMove={(status) => props.onMove(task, status)}
            onDragStart={() => props.onDragStart(task.id)}
            onDragEnd={props.onDragEnd}
          />
        ))}
      </div>
    </section>
  )
}
