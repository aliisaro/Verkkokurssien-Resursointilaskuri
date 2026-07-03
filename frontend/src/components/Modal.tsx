import { Input } from "@/components/ui/input"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { useState, useEffect } from "react"
import { Progress } from "@/components/ui/progress"

interface ModalProps {
  open: boolean
  isOpen: (open: boolean) => void
  alertTitle?: string
  description?: string
  confirmText?: string
  buttonIcon?: React.ReactNode
  buttonVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  onConfirm?: (title: string) => void
  placeholder?: string
  initialValue?: string  
  loading?: boolean
  loadingText?: string
  showInput?: boolean
}

export function Modal({
  open,
  isOpen,
  alertTitle,
  description,
  confirmText,
  buttonIcon,
  buttonVariant,
  onConfirm,
  initialValue,
  placeholder,
  loading,
  loadingText,
  showInput,
}: ModalProps) {
  const [value, setValue] = useState(initialValue ?? "")
  const trimmedValue = value.trim()
  const [hasTriedConfirm, setHasTriedConfirm] = useState(false)
  const [progress, setProgress] = useState(0)

  // If loading is true, show progress bar and increment progress
  useEffect(() => {
    if (!loading) return

    const interval = setInterval(() => {
      setProgress((current) => {
        if (current === 0) return Math.random() * 25
        if (current >= 95) {
          clearInterval(interval)
          return current
        }
        return Math.min(95, current + Math.random() * 25)
      })
    }, 500)

    return () => {
      clearInterval(interval)
      setProgress(0)
    }
  }, [loading])

  return (
    <AlertDialog open={open} onOpenChange={isOpen}>
      <AlertDialogContent>
        {/*While loading is true, show progress bar*/}
        {loading === true ? (
          <div className="flex flex-col gap-2">
            <p>{loadingText}</p>
            <Progress value={progress} className='transition-all duration-300'/>
          </div>
        ) : (
          <div>
            <AlertDialogHeader>
              <AlertDialogTitle>{alertTitle}</AlertDialogTitle>
              <AlertDialogDescription className="mb-4">{description}</AlertDialogDescription>

              {/*Show input if showInput is true */}
              {showInput && (
                <>
                  <Input
                    value={value}
                    placeholder={placeholder}
                    aria-label={placeholder}
                    aria-invalid={showInput && hasTriedConfirm && !trimmedValue}
                    onChange={(event) => setValue(event.target.value)}
                    className="text-sm mb-2 sm:mb-6 sm:text-md"
                  />
                </>
              )}
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Peruuta</AlertDialogCancel>
              <AlertDialogAction
                variant={buttonVariant}
                onClick={(event) => {
                  event.preventDefault()

                  if (showInput && !trimmedValue) {
                    setHasTriedConfirm(true)
                    return
                  }

                  onConfirm?.(trimmedValue)
                }}
              >
                {confirmText}
                {buttonIcon && <span>{buttonIcon}</span>}
              </AlertDialogAction>
            </AlertDialogFooter>
          </div>
        )}
      </AlertDialogContent>
    </AlertDialog>
  )
}