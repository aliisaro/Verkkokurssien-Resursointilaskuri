import { useEffect, useRef, useState } from "react"
import { useBlocker } from "react-router-dom"

export function useUnsavedChangesGuard(watchedData: unknown[]) {
  const [unsavedChanges, setUnsavedChanges] = useState(false)
  const baselineData = useRef<string | null>(null)

  useEffect(() => {
    const currentData = JSON.stringify(watchedData)
    console.log("EFFECT RUN", { baseline: baselineData.current, current: currentData })

    if (baselineData.current === null) {
      baselineData.current = currentData
      return
    }

    setUnsavedChanges(currentData !== baselineData.current)
  }, watchedData)

  const blocker = useBlocker(unsavedChanges)

  function skipNextChange(data?: unknown[]) {
    baselineData.current = JSON.stringify(data ?? watchedData)
  }

  return { unsavedChanges, setUnsavedChanges, skipNextChange, blocker }
}