import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { useBoard } from '../board/BoardContext'
import { LeafIcon, PlusIcon } from './icons'
import { useSavedLabel } from './useSavedLabel'

const NAV_ITEMS = [
  { to: '/board', label: 'Board' },
  { to: '/team', label: 'Team' },
  { to: '/overview', label: 'Overview' },
]

export function TopBar() {
  const { board, loadError } = useBoard()
  const savedLabel = useSavedLabel(board?.lastSavedAt ?? null)
  const offline = loadError !== null && board !== null
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  // On a filtered board, a new task starts with that person picked.
  const person = pathname.startsWith('/board') ? searchParams.get('person') : null
  const newTaskLink = person ? `/board/new?person=${encodeURIComponent(person)}` : '/board/new'

  return (
    <header className="topbar">
      <Link to="/board" className="brand">
        <span className="blob-icon brand-mark"><LeafIcon size={20} strokeWidth={1.9} /></span>
        <span className="brand-name">Team Task Board</span>
      </Link>

      <nav className="nav" aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="saved">
        <span className={offline ? 'saved-dot offline' : 'saved-dot'} aria-hidden="true" />
        <span>{offline ? 'Can’t reach the server' : savedLabel}</span>
      </div>

      <Link to={newTaskLink} className="btn btn-primary new-task-btn">
        <PlusIcon />
        <span className="label">New task</span>
      </Link>
    </header>
  )
}
