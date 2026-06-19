import { useEffect, useRef, useState } from "react"
import { useBlocker } from "react-router-dom"

export function useUnsavedChangesGuard(watchedData: unknown[]) {
  const [unsavedChanges, setUnsavedChanges] = useState(false)

  // Skip marking dirty right after loading saved data
  const skipDirtyTracking = useRef(true)

  useEffect(() => {
    if (skipDirtyTracking.current) {
      skipDirtyTracking.current = false
      return
    }
    setUnsavedChanges(true)
  }, watchedData)

  // Warn before navigating to another page in the app
  const blocker = useBlocker(unsavedChanges)

  // Call this before loading data so it isn't treated as a user change
  function skipNextChange() {
    skipDirtyTracking.current = true
  }

  return { unsavedChanges, setUnsavedChanges, skipNextChange, blocker }
}
