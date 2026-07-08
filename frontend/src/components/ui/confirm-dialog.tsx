import type { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

interface ConfirmDialogProps {
  open: boolean
  title: string
  description?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  /** Body copy. Defaults to the destructive "cannot be undone" warning. */
  body?: ReactNode
  /** `true` renders the confirm button in the destructive variant. */
  destructive?: boolean
  /** Disables the buttons and shows a spinner while the action is in flight. */
  busy?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/**
 * A small yes/no confirmation built on {@link Dialog}. Used to guard deletes.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  body,
  destructive = false,
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={busy ? () => {} : onCancel}
      title={title}
      description={description}
      className="max-w-md"
      footer={
        <>
          <Button variant="outline" onClick={onCancel} disabled={busy}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? 'destructive' : 'default'}
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? (
              <>
                <Loader2 className="animate-spin" aria-hidden /> Working…
              </>
            ) : (
              confirmLabel
            )}
          </Button>
        </>
      }
    >
      <p className="text-muted-foreground text-sm">
        {body ?? (destructive ? 'This action cannot be undone.' : null)}
      </p>
    </Dialog>
  )
}
