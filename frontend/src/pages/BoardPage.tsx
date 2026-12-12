import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { useBoard } from '../board/BoardContext'
import { COLUMNS, percent } from '../board/columns'
import { useBoardLinks } from '../board/useBoardLinks'
import { BoardColumn } from '../components/BoardColumn'
import { ColumnIcon, MoveIcon } from '../components/icons'
import type { Board, TaskStatus } from '../types'

export function BoardPage({ board }: { board: Board }) {
  const { highlightId, memberById, moveTask } = useBoard()
  const links = useBoardLinks()
  const navigate = useNavigate()
  const [draggingId, setDraggingId] = useState<number | null>(null)

  const { tasks, members, summary } = board
  const filteredMember = links.person ? memberById(links.person) : undefined
  const visibleTasks = filteredMember ? tasks.filter((t) => t.memberId === filteredMember.id) : tasks
  const doneCount = summary.byStatus.DONE

  const dropTask = (status: TaskStatus) => {
    const task = tasks.find((t) => t.id === draggingId)
    setDraggingId(null)
    if (task) void moveTask(task, status)
  }

  const filterChips = [
    { id: null, label: 'Everyone', avatar: { initials: String(members.length), avatarBg: '#E3DACA', avatarInk: '#22301F' } },
    ...members.map((m) => ({ id: m.id, label: m.firstName, avatar: m })),
  ]

  return (
    <main className="page">
      <div className="board-head">
        <div>
          <div className="eyebrow">5094i · Mini project · Team of {members.length}</div>
          <h1 className="page-title">Task board</h1>
        </div>
        <div className="head-stats">
          {COLUMNS.map((column) => (
            <div key={column.id} className="count-pill" style={{ background: column.bg }}>
              <span className="count-pill-icon" style={{ color: column.accent }}>
                <ColumnIcon status={column.id} />
              </span>
              <span>{column.label}</span>
              <strong>{summary.byStatus[column.id]}</strong>
            </div>
          ))}
          <div className="divider" aria-hidden="true" />
          <div className="progress-mini">
            <div className="progress-mini-label">
              <strong>{doneCount} of {summary.total}</strong> done
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: percent(doneCount, summary.total) }} />
            </div>
          </div>
        </div>
      </div>

      <div className="filter-row">
        <span className="filter-label">Showing</span>
        {filterChips.map((chip) => (
          <button
            key={chip.label}
            type="button"
            className="btn filter-chip"
            aria-pressed={(links.person ?? null) === chip.id}
            onClick={() => navigate(chip.id ? `/board?person=${chip.id}` : '/board')}
          >
            <span
              className="avatar"
              style={{ width: 26, height: 26, fontSize: 10.5, background: chip.avatar.avatarBg, color: chip.avatar.avatarInk }}
              aria-hidden="true"
            >
              {chip.avatar.initials}
            </span>
            {chip.label}
          </button>
        ))}
        <span className="filter-hint">
          <MoveIcon size={16} strokeWidth={1.8} />
          Drag a card to another column, or use its arrows
        </span>
      </div>

      <div className="columns">
        {COLUMNS.map((column) => (
          <BoardColumn
            key={column.id}
            column={column}
            tasks={visibleTasks.filter((t) => t.status === column.id)}
            count={summary.byStatus[column.id]}
            filteredMember={filteredMember}
            highlightId={highlightId}
            draggingId={draggingId}
            memberById={memberById}
            taskHref={links.task}
            addHref={links.newTask(column.id)}
            onMove={(task, status) => void moveTask(task, status)}
            onDragStart={setDraggingId}
            onDragEnd={() => setDraggingId(null)}
            onDropTask={dropTask}
          />
        ))}
      </div>

      {/* The add form (/board/new) and edit drawer (/board/task/:id) open on top of the board. */}
      <Outlet />
    </main>
  )
}
