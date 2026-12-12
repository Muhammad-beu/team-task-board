import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { BoardProvider, useBoard } from './board/BoardContext'
import { Toast } from './components/Toast'
import { TopBar } from './components/TopBar'
import { BoardPage } from './pages/BoardPage'
import { EditTaskDrawer } from './pages/EditTaskDrawer'
import { NewTaskModal } from './pages/NewTaskModal'
import { OverviewPage } from './pages/OverviewPage'
import { TeamPage } from './pages/TeamPage'

export default function App() {
  return (
    <BrowserRouter>
      <BoardProvider>
        <div className="app">
          <TopBar />
          <Screens />
          <Toast />
        </div>
      </BoardProvider>
    </BrowserRouter>
  )
}

function Screens() {
  const { board, loadError, reload } = useBoard()

  if (!board && loadError) {
    return (
      <div className="status-screen">
        <h1>Can’t load the board</h1>
        <p>{loadError}. Check that the backend is running, then try again.</p>
        <button type="button" className="btn btn-primary" onClick={() => void reload()}>Try again</button>
      </div>
    )
  }

  if (!board) {
    return (
      <div className="status-screen" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Loading the board… The free server may need up to a minute to wake up.</p>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/board" replace />} />
      <Route path="/board" element={<BoardPage board={board} />}>
        <Route path="new" element={<NewTaskModal board={board} />} />
        <Route path="task/:taskId" element={<EditTaskDrawer board={board} />} />
      </Route>
      <Route path="/team" element={<TeamPage board={board} />} />
      <Route path="/overview" element={<OverviewPage board={board} />} />
      <Route path="*" element={<Navigate to="/board" replace />} />
    </Routes>
  )
}
