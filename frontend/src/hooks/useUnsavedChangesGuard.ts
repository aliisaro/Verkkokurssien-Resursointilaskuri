import { useCallback, useEffect, useRef, useState } from "react"
import { useBlocker } from "react-router-dom"

export function useUnsavedChangesGuard(watchedData: unknown[]) {
  const [unsavedChanges, setUnsavedChanges] = useState(false)
  const baselineData = useRef<string | null>(null)
  const latestWatchedData = useRef(watchedData)

  useEffect(() => {
    latestWatchedData.current = watchedData
  }, [watchedData])

  useEffect(() => {
    const currentData = JSON.stringify(watchedData)

    if (baselineData.current === null) {
      baselineData.current = currentData
      return
    }

    setUnsavedChanges(currentData !== baselineData.current)
  }, [watchedData])

  const blocker = useBlocker(unsavedChanges)

  const skipNextChange = useCallback((data?: unknown[]) => {
    baselineData.current = JSON.stringify(data ?? latestWatchedData.current)
  }, [])

  return { unsavedChanges, setUnsavedChanges, skipNextChange, blocker }
}