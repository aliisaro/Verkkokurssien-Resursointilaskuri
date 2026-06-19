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
  onConfirm?: (title: string) => void
  placeholder?: string
  initialValue?: string  
  loading?: boolean
  loadingText?: string
  showInput?: boolean
  inputLabel?: string
}

export function Modal(props: ModalProps) {
  const { open, isOpen, alertTitle, description, confirmText, buttonIcon, onConfirm, initialValue, placeholder, loading, loadingText, showInput } = props
  const [value, setValue] = useState(initialValue ?? "")

  useEffect(() => {
    if (open) {
      setValue(initialValue ?? "")
    }
  }, [open, initialValue])

  return (
    <AlertDialog open={open} onOpenChange={isOpen}>
      <AlertDialogContent>
        {/*While loading is true, show progress bar*/}
        {loading === true ? (
          <div className="flex flex-col gap-2">
            <p>{loadingText}</p>
            <Progress value={undefined} className="animate-pulse" />
          </div>
        ) : (
          <div>
            <AlertDialogHeader>
              <AlertDialogTitle>{alertTitle}</AlertDialogTitle>
              <AlertDialogDescription className="mb-4">{description}</AlertDialogDescription>

              {/*Show input and label if showInput is true */}
              {showInput && (
                <>
                  <Input
                    value={value}
                    placeholder={placeholder}
                    onChange={(event) => setValue(event.target.value)}
                    className="mb-6"
                  />
                </>
              )}
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Peruuta</AlertDialogCancel>
              <AlertDialogAction onClick={() => onConfirm?.(value)}>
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