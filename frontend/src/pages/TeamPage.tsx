import { Link } from 'react-router-dom'
import { COLUMNS } from '../board/columns'
import { Avatar } from '../components/Avatar'
import { ArrowRightIcon } from '../components/icons'
import type { Board, Task } from '../types'

/** What the person should work on next: something in progress first, then something to do. */
function nextTask(tasks: Task[]): Task | undefined {
  return tasks.find((t) => t.status === 'IN_PROGRESS') ?? tasks.find((t) => t.status === 'TODO')
}

export function TeamPage({ board }: { board: Board }) {
  return (
    <main className="page" style={{ gap: 20 }}>
      <div style={{ flex: 'none' }}>
        <div className="eyebrow">5094i · {board.members.length} people</div>
        <h1 className="page-title" style={{ marginBottom: 4 }}>Who's doing what</h1>
        <p className="team-intro">Every task has one person. Open someone's tasks to see only their cards on the board.</p>
      </div>

      <div className="team-grid">
        {board.members.map((member) => {
          const counts = board.summary.byMember[member.id]
          const total = COLUMNS.reduce((sum, c) => sum + counts[c.id], 0)
          const next = nextTask(board.tasks.filter((t) => t.memberId === member.id))

          return (
            <div key={member.id} className="panel member-card">
              <div className="member-head">
                <Avatar member={member} size={56} fontSize={18} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="member-name">{member.name}</div>
                  <div className="member-role">{member.role}</div>
                </div>
                <div className="member-total">
                  <div className="member-total-num">{total}</div>
                  <div className="member-total-label">tasks</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="stack-bar">
                  {COLUMNS.map((c) => (
                    <div key={c.id} style={{ width: total ? `${(counts[c.id] / total) * 100}%` : '0%', background: c.chart }} />
                  ))}
                </div>
                <div className="legend">
                  {COLUMNS.map((c) => (
                    <span key={c.id} className="legend-item">
                      <span className="dot" style={{ background: c.chart }} />
                      {c.label} <strong>{counts[c.id]}</strong>
                    </span>
                  ))}
                </div>
              </div>

              <div className="member-foot">
                <div className="next-up">
                  Next up: <span>{next ? next.title : 'Nothing planned — all clear'}</span>
                </div>
                <Link to={`/board?person=${member.id}`} className="btn btn-outline">
                  See {member.firstName}’s tasks
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </main>
  )
}
