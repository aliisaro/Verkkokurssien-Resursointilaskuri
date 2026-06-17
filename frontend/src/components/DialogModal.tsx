import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogFooter, DialogContent, DialogDescription } from "@/components/ui/dialog"
import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"

interface DialogModalProps {
  open: boolean
  isOpen: (open: boolean) => void
  description?: string
  confirmText?: string
  buttonIcon?: React.ReactNode
  onConfirm?: (fileName: string) => void
  defaultTitle?: string
  loading?: boolean
  loadingText?: string
}

export function DialogModal(props: DialogModalProps) {
  const { open, isOpen, description, confirmText, buttonIcon, onConfirm, defaultTitle, loading, loadingText } = props
  const [title, setTitle] = useState(defaultTitle)

  return (
    <Dialog open={open} onOpenChange={isOpen}>
      <DialogContent>
        {/*While loading is true, show progress bar*/}
        {loading === true ? (
          <div className="flex flex-col gap-2">
            <p>{loadingText}</p>
            <Progress value={undefined} className="animate-pulse" />
          </div>
        ) : (
          <div>
            <DialogDescription className="mb-4">{description}</DialogDescription>

            <Label>Tiedoston nimi</Label>

            <Input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="my-2"
            />

            <DialogFooter>
              <Button
                onClick={() => {
                  onConfirm?.(title || "")
                }}
              >
                {confirmText}
                {buttonIcon && <span>{buttonIcon}</span>}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}