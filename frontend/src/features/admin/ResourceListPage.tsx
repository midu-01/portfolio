import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, Pencil, Plus, Trash2 } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/components/ui/toast'
import { AdminApiError, createCrudApi } from '@/features/admin/api'
import { ResourceForm } from '@/features/admin/ResourceForm'
import { useCollection } from '@/features/admin/useCollection'
import {
  fromFieldValue,
  toFieldValue,
  type FormState,
} from '@/features/admin/fields'
import type { AdminEntity, ResourceConfig } from '@/features/admin/resources'

/** Blank editing state for a create dialog. */
function emptyForm(config: ResourceConfig<AdminEntity>): FormState {
  const state: FormState = {}
  for (const field of config.fields) {
    state[field.key] = field.type === 'boolean' ? false : ''
  }
  return state
}

/** Editing state derived from an existing entity. */
function formFromEntity(
  config: ResourceConfig<AdminEntity>,
  entity: AdminEntity
): FormState {
  const state: FormState = {}
  for (const field of config.fields) {
    state[field.key] = toFieldValue(field.type, entity[field.key])
  }
  return state
}

/** Builds a write payload from the form state, merged onto a base entity. */
function payloadFromForm(
  config: ResourceConfig<AdminEntity>,
  state: FormState,
  base: AdminEntity
): AdminEntity {
  const payload: AdminEntity = { ...base }
  for (const field of config.fields) {
    payload[field.key] = fromFieldValue(field.type, state[field.key])
  }
  return payload
}

/**
 * The generic admin screen for a reorderable collection: a titled list of cards
 * with add / edit / delete and up-down reordering, all driven by a
 * {@link ResourceConfig}. Every mutation refetches so the list stays in sync.
 */
export function ResourceListPage({
  config,
}: {
  config: ResourceConfig<AdminEntity>
}) {
  // A stable CRUD client for this collection's path.
  const crud = useMemo(
    () => createCrudApi<AdminEntity>(config.apiPath),
    [config.apiPath]
  )
  const { status, items, error, reload } = useCollection(crud)
  const { toast } = useToast()

  const [editing, setEditing] = useState<AdminEntity | null>(null)
  const [creating, setCreating] = useState(false)
  const [deleting, setDeleting] = useState<AdminEntity | null>(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const [reordering, setReordering] = useState(false)

  const closeForm = () => {
    setCreating(false)
    setEditing(null)
  }

  const handleSaved = () => {
    const wasCreate = creating
    closeForm()
    toast({
      variant: 'success',
      title: wasCreate
        ? `${config.singular} created`
        : `${config.singular} updated`,
    })
    void reload()
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setDeleteBusy(true)
    try {
      await crud.remove(deleting.id)
      toast({ variant: 'success', title: `${config.singular} deleted` })
      setDeleting(null)
      await reload()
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

  const move = async (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= items.length || reordering) return
    const next = [...items]
    ;[next[index], next[target]] = [next[target], next[index]]
    setReordering(true)
    try {
      await crud.reorder(next.map((i) => i.id))
      await reload()
    } catch (err) {
      toast({
        variant: 'error',
        title: 'Reorder failed',
        description:
          err instanceof AdminApiError ? err.message : 'Please try again.',
      })
      await reload()
    } finally {
      setReordering(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Badge variant="eyebrow">{config.title}</Badge>
          <h1 className="text-2xl font-semibold tracking-tight">
            {config.title}
          </h1>
        </div>
        <Button onClick={() => setCreating(true)}>
          <Plus className="size-4" /> Add new
        </Button>
      </div>

      <div className="mt-8">
        {status === 'loading' ? (
          <div className="flex flex-col gap-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-20 w-full rounded-2xl" />
            ))}
          </div>
        ) : status === 'error' ? (
          <Card className="flex flex-col items-center gap-4 py-14 text-center">
            <p className="text-muted-foreground text-sm">
              {error ?? 'Something went wrong.'}
            </p>
            <Button variant="outline" onClick={() => void reload()}>
              Try again
            </Button>
          </Card>
        ) : items.length === 0 ? (
          <Card className="flex flex-col items-center gap-4 py-14 text-center">
            <p className="text-muted-foreground max-w-sm text-sm">
              No {config.title.toLowerCase()} yet. Add your first one.
            </p>
            <Button onClick={() => setCreating(true)}>
              <Plus className="size-4" /> Add new
            </Button>
          </Card>
        ) : (
          <ul className="flex flex-col gap-3">
            {items.map((item, index) => {
              const secondary = config.secondary?.(item) ?? null
              const badges = config.badges?.(item) ?? []
              return (
                <li key={item.id}>
                  <Card className="flex-row items-center gap-4 px-5 py-4">
                    {/* Reorder controls */}
                    <div className="flex flex-col">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        aria-label="Move up"
                        disabled={index === 0 || reordering}
                        onClick={() => void move(index, -1)}
                      >
                        <ChevronUp className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        aria-label="Move down"
                        disabled={index === items.length - 1 || reordering}
                        onClick={() => void move(index, 1)}
                      >
                        <ChevronDown className="size-4" />
                      </Button>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">
                        {config.primary(item)}
                      </p>
                      {secondary ? (
                        <p className="text-muted-foreground truncate text-sm">
                          {secondary}
                        </p>
                      ) : null}
                      {badges.length ? (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {badges.map((b) => (
                            <Badge key={b} variant="muted">
                              {b}
                            </Badge>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${config.singular}`}
                        onClick={() => setEditing(item)}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        aria-label={`Delete ${config.singular}`}
                        onClick={() => setDeleting(item)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {/* Create / edit dialog */}
      <ResourceForm
        open={creating || editing !== null}
        title={
          editing ? `Edit ${config.singular}` : `New ${config.singular}`
        }
        fields={config.fields}
        initial={
          editing
            ? formFromEntity(config, editing)
            : emptyForm(config)
        }
        submit={async (state) => {
          const base: AdminEntity = editing
            ? editing
            : { id: '', order: items.length }
          const payload = payloadFromForm(config, state, base)
          if (editing) {
            await crud.update(editing.id, payload)
          } else {
            await crud.create(payload)
          }
        }}
        onSaved={handleSaved}
        onClose={closeForm}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        open={deleting !== null}
        title={`Delete ${config.singular}?`}
        description={
          deleting ? `“${config.primary(deleting)}” will be removed.` : undefined
        }
        confirmLabel="Delete"
        destructive
        busy={deleteBusy}
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleting(null)}
      />
    </div>
  )
}
