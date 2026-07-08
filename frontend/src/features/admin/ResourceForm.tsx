import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { AdminApiError } from '@/features/admin/api'
import {
  FORM_GRID,
  FormField,
  isFullWidth,
  validateFields,
  type FieldDef,
  type FieldValue,
  type FormState,
} from '@/features/admin/fields'
import { cn } from '@/lib/utils'

interface ResourceFormProps {
  open: boolean
  title: string
  description?: string
  fields: FieldDef[]
  /** Initial editing state (built from an existing entity, or blank for create). */
  initial: FormState
  /** Persists the form; throws {@link AdminApiError} on failure. */
  submit: (state: FormState) => Promise<void>
  /** Called after a successful save (parent closes, refetches, toasts). */
  onSaved: () => void
  onClose: () => void
  submitLabel?: string
}

/**
 * The shared create/edit dialog for every admin collection. Renders a field for
 * each {@link FieldDef}, validates client-side (mirroring the backend rules),
 * maps any server `fieldErrors` back onto the inputs, and disables while saving.
 */
export function ResourceForm({
  open,
  title,
  description,
  fields,
  initial,
  submit,
  onSaved,
  onClose,
  submitLabel = 'Save',
}: ResourceFormProps) {
  const [state, setState] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  // Reset the form whenever it (re)opens for a new target.
  useEffect(() => {
    if (open) {
      setState(initial)
      setErrors({})
      setFormError(null)
      setSaving(false)
    }
    // `initial` is rebuilt per-open by the parent; key off `open` only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const setField = (key: string, value: FieldValue) => {
    setState((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleSubmit = async () => {
    const clientErrors = validateFields(fields, state)
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors)
      return
    }
    setSaving(true)
    setFormError(null)
    try {
      await submit(state)
      onSaved()
    } catch (err) {
      if (err instanceof AdminApiError) {
        if (Object.keys(err.fieldErrors).length) {
          setErrors(err.fieldErrors)
          setFormError(null)
        } else {
          setFormError(err.message)
        }
      } else {
        setFormError('Something went wrong. Please try again.')
      }
      setSaving(false)
    }
  }

  return (
    <Dialog
      open={open}
      onClose={saving ? () => {} : onClose}
      title={title}
      description={description}
      className="max-w-2xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? 'Saving…' : submitLabel}
          </Button>
        </>
      }
    >
      <form
        className={FORM_GRID}
        onSubmit={(e) => {
          e.preventDefault()
          void handleSubmit()
        }}
      >
        {fields.map((field) => (
          <div
            key={field.key}
            className={cn(isFullWidth(field) && 'sm:col-span-2')}
          >
            <FormField
              field={field}
              value={state[field.key] ?? ''}
              error={errors[field.key]}
              onChange={(value) => setField(field.key, value)}
            />
          </div>
        ))}

        {formError ? (
          <p role="alert" className="text-destructive sm:col-span-2 text-sm">
            {formError}
          </p>
        ) : null}

        {/* Enables Enter-to-submit without a visible extra button. */}
        <button type="submit" className="hidden" aria-hidden />
      </form>
    </Dialog>
  )
}
