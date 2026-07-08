import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

/**
 * The set of editing controls a resource field can use. `stringList` edits a
 * `string[]` as one-item-per-line; `number` covers nullable Integer/Double.
 */
export type FieldType =
  | 'text'
  | 'textarea'
  | 'url'
  | 'email'
  | 'date'
  | 'number'
  | 'boolean'
  | 'stringList'

/** Declarative description of one editable field on an admin resource. */
export interface FieldDef {
  key: string
  label: string
  type: FieldType
  required?: boolean
  placeholder?: string
  help?: string
  /** Span both columns of the form grid (defaults on for textarea/stringList). */
  fullWidth?: boolean
}

/** A field value while editing: a string for most types, boolean for toggles. */
export type FieldValue = string | boolean

/** The editable form state keyed by field. */
export type FormState = Record<string, FieldValue>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Converts a stored entity value into its editing representation. */
export function toFieldValue(type: FieldType, value: unknown): FieldValue {
  switch (type) {
    case 'boolean':
      return Boolean(value)
    case 'stringList':
      return Array.isArray(value) ? value.join('\n') : ''
    case 'number':
      return value === null || value === undefined ? '' : String(value)
    default:
      return value == null ? '' : String(value)
  }
}

/** Converts an editing value back into the JSON payload value for a field. */
export function fromFieldValue(type: FieldType, value: FieldValue): unknown {
  switch (type) {
    case 'boolean':
      return Boolean(value)
    case 'stringList': {
      const items = String(value)
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
      return items.length ? items : null
    }
    case 'number': {
      const s = String(value).trim()
      if (!s) return null
      const n = Number(s)
      return Number.isNaN(n) ? null : n
    }
    default: {
      const s = String(value).trim()
      return s ? s : null
    }
  }
}

/**
 * Client-side validation mirroring the backend `@NotBlank`/`@Email` rules.
 * Returns a `{ field: message }` map (empty when valid).
 */
export function validateFields(
  fields: FieldDef[],
  state: FormState
): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const field of fields) {
    const value = state[field.key]
    if (field.required) {
      const empty =
        field.type === 'stringList'
          ? String(value).trim() === ''
          : field.type === 'boolean'
            ? false
            : String(value ?? '').trim() === ''
      if (empty) {
        errors[field.key] = `${field.label} is required.`
        continue
      }
    }
    if (
      field.type === 'email' &&
      String(value ?? '').trim() &&
      !EMAIL_RE.test(String(value).trim())
    ) {
      errors[field.key] = 'Enter a valid email address.'
    }
  }
  return errors
}

interface FormFieldProps {
  field: FieldDef
  value: FieldValue
  error?: string
  onChange: (value: FieldValue) => void
}

/** Renders a single labeled control for a {@link FieldDef}. */
export function FormField({ field, value, error, onChange }: FormFieldProps) {
  const id = `field-${field.key}`
  const errorId = `${id}-error`
  const helpId = `${id}-help`
  const invalid = Boolean(error)
  const describedBy = error ? errorId : field.help ? helpId : undefined

  if (field.type === 'boolean') {
    return (
      <label
        htmlFor={id}
        className="border-input bg-background flex cursor-pointer items-center justify-between gap-3 rounded-md border px-3 py-2.5"
      >
        <span className="text-sm font-medium">{field.label}</span>
        <input
          id={id}
          type="checkbox"
          className="accent-primary size-4"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
        />
      </label>
    )
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>
        {field.label}
        {field.required ? (
          <>
            <span className="text-destructive" aria-hidden>
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </Label>

      {field.type === 'textarea' || field.type === 'stringList' ? (
        <Textarea
          id={id}
          value={String(value)}
          placeholder={field.placeholder}
          aria-invalid={invalid}
          aria-required={field.required || undefined}
          aria-describedby={describedBy}
          rows={field.type === 'stringList' ? 4 : 3}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <Input
          id={id}
          type={
            field.type === 'date'
              ? 'date'
              : field.type === 'number'
                ? 'number'
                : field.type === 'email'
                  ? 'email'
                  : field.type === 'url'
                    ? 'url'
                    : 'text'
          }
          value={String(value)}
          placeholder={field.placeholder}
          aria-invalid={invalid}
          aria-required={field.required || undefined}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {error ? (
        <p id={errorId} className="text-destructive text-xs">
          {error}
        </p>
      ) : field.help ? (
        <p id={helpId} className="text-muted-foreground text-xs">
          {field.help}
        </p>
      ) : null}
    </div>
  )
}

/** Utility: true when a field should occupy the full grid width. */
export function isFullWidth(field: FieldDef): boolean {
  return (
    field.fullWidth ?? (field.type === 'textarea' || field.type === 'stringList')
  )
}

/** Shared grid className for laying out a set of form fields. */
export const FORM_GRID = cn('grid gap-4 sm:grid-cols-2')
