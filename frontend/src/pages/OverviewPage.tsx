import { COLUMNS, percent } from '../board/columns'
import { Avatar } from '../components/Avatar'
import { ColumnIcon } from '../components/icons'
import type { Board, TaskStatus } from '../types'

const RING_RADIUS: Record<TaskStatus, number> = { TODO: 84, IN_PROGRESS: 64, DONE: 44 }
const RING_TRACK: Record<TaskStatus, string> = { TODO: '#F1E8D4', IN_PROGRESS: '#E6EBDB', DONE: '#DFE8E1' }
const RING_NAME: Record<TaskStatus, string> = { TODO: 'Outer', IN_PROGRESS: 'Middle', DONE: 'Inner' }

/** stroke-dasharray that fills part of a circle. */
function ringDash(radius: number, part: number, total: number): string {
  const circumference = 2 * Math.PI * radius
  const filled = total ? (part / total) * circumference : 0
  return `${filled.toFixed(1)} ${circumference.toFixed(1)}`
}

export function OverviewPage({ board }: { board: Board }) {
  const { summary, members } = board
  const { total, byStatus } = summary
  const ringsLabel = `To Do ${byStatus.TODO}, In Progress ${byStatus.IN_PROGRESS}, Done ${byStatus.DONE} of ${total} tasks`

  return (
    <main className="page">
      <div style={{ flex: 'none' }}>
        <div className="eyebrow">Overview</div>
        <h1 className="page-title">Board overview</h1>
      </div>

      <div className="stat-grid">
        {COLUMNS.map((column) => (
          <div key={column.id} className="stat-card" style={{ background: column.bg }}>
            <div style={{ flex: 1 }}>
              <div className="stat-label">{column.label}</div>
              <div className="stat-num">{byStatus[column.id]}</div>
            </div>
            <div className="stat-side">
              <div className="blob-icon stat-icon" style={{ color: column.accent }}>
                <ColumnIcon status={column.id} size={24} />
              </div>
              <div className="stat-share">{percent(byStatus[column.id], total)} of tasks</div>
            </div>
          </div>
        ))}
      </div>

      <div className="overview-grid">
        <div className="panel overview-panel">
          <div>
            <h2 className="panel-title">Progress rings</h2>
            <p className="panel-text">
              Each ring is one column's share of the {total} tasks. The inner ring fills as tasks get done.
            </p>
          </div>
          <div className="rings">
            <svg width="210" height="210" viewBox="0 0 200 200" role="img" aria-label={ringsLabel}>
              {COLUMNS.map((c) => (
                <circle key={c.id} cx="100" cy="100" r={RING_RADIUS[c.id]} fill="none" stroke={RING_TRACK[c.id]} strokeWidth="14" />
              ))}
              <g transform="rotate(-90 100 100)">
                {COLUMNS.map((c) => (
                  <circle
                    key={c.id}
                    className="ring-arc"
                    cx="100"
                    cy="100"
                    r={RING_RADIUS[c.id]}
                    fill="none"
                    stroke={c.chart}
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={ringDash(RING_RADIUS[c.id], byStatus[c.id], total)}
                  />
                ))}
              </g>
              <text x="100" y="98" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="30" fontWeight="600" fill="#22301F">
                {percent(byStatus.DONE, total)}
              </text>
              <text x="100" y="118" textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize="12" fill="#59614F">done</text>
            </svg>
            <div className="ring-legend">
              {COLUMNS.map((c) => (
                <div key={c.id} className="ring-legend-row">
                  <span className="dot" style={{ width: 11, height: 11, background: c.chart }} />
                  {RING_NAME[c.id]} · {c.label}
                  <strong>{byStatus[c.id]}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel overview-panel alt">
          <div>
            <h2 className="panel-title">By person</h2>
            <p className="panel-text">How many tasks each team member has in every column.</p>
          </div>
          <table className="people-table">
            <thead>
              <tr>
                <th scope="col">Person</th>
                {COLUMNS.map((c) => <th key={c.id} scope="col">{c.label}</th>)}
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => {
                const counts = summary.byMember[member.id]
                return (
                  <tr key={member.id}>
                    <th scope="row">
                      <div className="person-cell">
                        <Avatar member={member} size={24} fontSize={10} />
                        {member.firstName}
                      </div>
                    </th>
                    {COLUMNS.map((c) => <td key={c.id}>{counts[c.id]}</td>)}
                    <td className="total">{COLUMNS.reduce((sum, c) => sum + counts[c.id], 0)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
