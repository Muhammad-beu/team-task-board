import { useSearchParams } from 'react-router-dom'

/**
 * The board URL keeps the person filter (?person=mu) while the add form or the
 * edit drawer is open, so closing them goes back to the same filtered board.
 */
export function useBoardLinks() {
  const [searchParams] = useSearchParams()
  const person = searchParams.get('person')
  const keep = (path: string, extra: Record<string, string> = {}) => {
    const params = new URLSearchParams(extra)
    if (person) params.set('person', person)
    const query = params.toString()
    return query ? `${path}?${query}` : path
  }

  return {
    person,
    board: keep('/board'),
    task: (id: number) => keep(`/board/task/${id}`),
    newTask: (column?: string) => keep('/board/new', column ? { column } : {}),
  }
}
