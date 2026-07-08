import { useEffect, useRef, useState } from 'react'
import { FileText, Trash2, Upload } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/components/ui/toast'
import {
  AdminApiError,
  deleteResume,
  getResumeMeta,
  uploadResume,
  type ResumeMetadata,
} from '@/features/admin/api'

/** Human-readable file size, e.g. "842 KB" or "1.3 MB". */
function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${Math.round(kb)} KB`
  return `${(kb / 1024).toFixed(1)} MB`
}

/** Formats the RFC-3339 upload timestamp as a plain date. */
function formatUploaded(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * The resume upload control: shows the current PDF (name, size, upload date) and
 * lets the admin upload/replace or delete it. Self-contained — loads its own
 * metadata and is independent of the profile document. Uploading replaces the
 * one stored file; the public site downloads it from `GET /api/public/resume`.
 */
export function ResumeFileCard() {
  const { toast } = useToast()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [meta, setMeta] = useState<ResumeMetadata | null>(null)
  const [busy, setBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let active = true
    getResumeMeta()
      .then((data) => {
        if (!active) return
        setMeta(data)
        setStatus('ready')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [])

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    // Reset the input so re-selecting the same file still fires onChange.
    e.target.value = ''
    if (!file) return
    setBusy(true)
    try {
      const saved = await uploadResume(file)
      setMeta(saved)
      toast({ variant: 'success', title: 'Resume uploaded' })
    } catch (err) {
      toast({
        variant: 'error',
        title: 'Upload failed',
        description:
          err instanceof AdminApiError ? err.message : 'Please try again.',
      })
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = async () => {
    setBusy(true)
    try {
      await deleteResume()
      setMeta(null)
      toast({ variant: 'success', title: 'Resume removed' })
    } catch (err) {
      toast({
        variant: 'error',
        title: 'Delete failed',
        description:
          err instanceof AdminApiError ? err.message : 'Please try again.',
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resume file</CardTitle>
      </CardHeader>
      <CardContent>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => void handleFile(e)}
        />

        {status === 'loading' ? (
          <Skeleton className="h-16 w-full rounded-xl" />
        ) : status === 'error' ? (
          <p className="text-muted-foreground text-sm">
            Could not load the current resume.
          </p>
        ) : meta ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
                <FileText className="size-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium">{meta.filename}</p>
                <p className="text-muted-foreground text-xs">
                  {formatSize(meta.size)}
                  {meta.uploadedAt
                    ? ` · uploaded ${formatUploaded(meta.uploadedAt)}`
                    : ''}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button
                variant="outline"
                disabled={busy}
                onClick={() => inputRef.current?.click()}
              >
                <Upload className="size-4" /> Replace
              </Button>
              <Button
                variant="destructive"
                disabled={busy}
                onClick={() => void handleDelete()}
              >
                <Trash2 className="size-4" /> Delete
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-3">
            <p className="text-muted-foreground text-sm">
              No resume uploaded yet. Upload a PDF to show the download on your
              public site.
            </p>
            <Button
              disabled={busy}
              onClick={() => inputRef.current?.click()}
            >
              <Upload className="size-4" /> Upload PDF
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
