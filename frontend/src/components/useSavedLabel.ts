import { useEffect, useState } from 'react'

/** "Saved just now", "Saved 5 min ago", ... Refreshes every 30 seconds. */
export function useSavedLabel(lastSavedAt: string | null): string {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  if (!lastSavedAt) return 'Nothing saved yet'
  // A save newer than the last tick gives a negative age, which also reads "just now".
  const minutes = Math.floor((now - new Date(lastSavedAt).getTime()) / 60_000)
  if (minutes < 1) return 'Saved just now'
  if (minutes < 60) return `Saved ${minutes} min ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `Saved ${hours} h ago`
  return `Saved on ${new Date(lastSavedAt).toLocaleDateString()}`
}
