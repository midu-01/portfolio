import { useEffect, useState } from 'react'
import { Check, Mail, Trash2 } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/components/ui/toast'
import {
  AdminApiError,
  deleteMessage,
  listMessages,
  markMessageRead,
} from '@/features/admin/api'
import type { MessageResponse } from '@/features/contact/api'

/** RFC-3339 instant → a readable local date/time. */
function formatReceived(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

/**
 * The contact-form inbox: submissions newest-first with mark-as-read and delete.
 * Unread messages carry an accent dot; the header shows the unread count.
 */
export function AdminMessagesPage() {
  const { toast } = useToast()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [messages, setMessages] = useState<MessageResponse[]>([])
  const [deleting, setDeleting] = useState<MessageResponse | null>(null)
  const [deleteBusy, setDeleteBusy] = useState(false)

  const load = () => {
    setStatus('loading')
    listMessages()
      .then((data) => {
        setMessages(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [])

  const unread = messages.filter((m) => !m.read).length

  const handleMarkRead = async (message: MessageResponse) => {
    // Optimistic; revert on failure.
    setMessages((prev) =>
      prev.map((m) => (m.id === message.id ? { ...m, read: true } : m))
    )
    try {
      await markMessageRead(message.id)
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) => (m.id === message.id ? { ...m, read: false } : m))
      )
      toast({
        variant: 'error',
        title: 'Could not mark as read',
        description:
          err instanceof AdminApiError ? err.message : 'Please try again.',
      })
    }
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setDeleteBusy(true)
    try {
      await deleteMessage(deleting.id)
      setMessages((prev) => prev.filter((m) => m.id !== deleting.id))
      toast({ variant: 'success', title: 'Message deleted' })
      setDeleting(null)
    } catch (err) {
      toast({
        variant: 'error',
        title: 'Delete failed',
        description:
          err instanceof AdminApiError ? err.message : 'Please try again.',
      })
    } finally {
      setDeleteBusy(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col gap-2">
        <Badge variant="eyebrow">Inbox</Badge>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
          {unread > 0 ? <Badge>{unread} unread</Badge> : null}
        </div>
      </div>

      <div className="mt-8">
        {status === 'loading' ? (
          <div className="flex flex-col gap-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-28 w-full rounded-2xl" />
            ))}
          </div>
        ) : status === 'error' ? (
          <Card className="flex flex-col items-center gap-4 py-14 text-center">
            <p className="text-muted-foreground text-sm">
              Could not load messages.
            </p>
            <Button variant="outline" onClick={load}>
              Try again
            </Button>
          </Card>
        ) : messages.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 py-14 text-center">
            <div className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-xl">
              <Mail className="size-6" aria-hidden />
            </div>
            <p className="text-muted-foreground text-sm">No messages yet.</p>
          </Card>
        ) : (
          <ul className="flex flex-col gap-3">
            {messages.map((m) => (
              <li key={m.id}>
                <Card className="gap-3 px-5 py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {!m.read ? (
                          <span
                            className="bg-primary size-2 shrink-0 rounded-full"
                            aria-label="Unread"
                          />
                        ) : null}
                        <p className="truncate font-medium">{m.name}</p>
                      </div>
                      <a
                        href={`mailto:${m.email}`}
                        className="text-muted-foreground hover:text-foreground text-sm break-all"
                      >
                        {m.email}
                      </a>
                    </div>
                    <time
                      dateTime={m.createdAt}
                      className="text-muted-foreground font-mono text-xs"
                    >
                      {formatReceived(m.createdAt)}
                    </time>
                  </div>

                  <p className="text-sm whitespace-pre-wrap">{m.message}</p>

                  <div className="flex justify-end gap-2">
                    {!m.read ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => void handleMarkRead(m)}
                      >
                        <Check className="size-4" /> Mark read
                      </Button>
                    ) : null}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => setDeleting(m)}
                    >
                      <Trash2 className="size-4" /> Delete
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ConfirmDialog
        open={deleting !== null}
        title="Delete message?"
        description={deleting ? `From ${deleting.name}.` : undefined}
        confirmLabel="Delete"
        destructive
        busy={deleteBusy}
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleting(null)}
      />
    </div>
  )
}
