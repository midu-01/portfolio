import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/components/ui/toast'
import { AdminApiError, getAdminProfile, saveAdminProfile } from '@/features/admin/api'
import { ResumeFileCard } from '@/features/admin/ResumeFileCard'
import {
  FORM_GRID,
  FormField,
  isFullWidth,
  fromFieldValue,
  toFieldValue,
  validateFields,
  type FieldDef,
  type FieldValue,
  type FormState,
} from '@/features/admin/fields'
import { cn } from '@/lib/utils'
import type { Profile, SocialLinks } from '@/types/portfolio'

/** Core profile fields (everything except the nested social links). */
const DETAIL_FIELDS: FieldDef[] = [
  { key: 'fullName', label: 'Full name', type: 'text', required: true },
  { key: 'title', label: 'Title', type: 'text', required: true },
  { key: 'tagline', label: 'Tagline', type: 'text', fullWidth: true },
  { key: 'bio', label: 'Bio', type: 'textarea' },
  { key: 'email', label: 'Email', type: 'email', required: true },
  { key: 'phone', label: 'Phone', type: 'text' },
  { key: 'location', label: 'Location', type: 'text' },
  { key: 'avatarUrl', label: 'Avatar URL', type: 'url' },
]

/** The six social/competitive links, edited under their own heading. */
const SOCIAL_FIELDS: FieldDef[] = [
  { key: 'github', label: 'GitHub', type: 'url' },
  { key: 'linkedin', label: 'LinkedIn', type: 'url' },
  { key: 'portfolio', label: 'Portfolio', type: 'url' },
  { key: 'codeforces', label: 'Codeforces', type: 'url' },
  { key: 'atcoder', label: 'AtCoder', type: 'url' },
  { key: 'leetcode', label: 'LeetCode', type: 'url' },
]

const ALL_FIELDS = [...DETAIL_FIELDS, ...SOCIAL_FIELDS]

/** Builds the flat editing state from a loaded profile (or a blank one). */
function toForm(profile: Profile | null): FormState {
  const state: FormState = {}
  for (const field of DETAIL_FIELDS) {
    state[field.key] = toFieldValue(
      field.type,
      profile ? (profile as unknown as Record<string, unknown>)[field.key] : ''
    )
  }
  const social = profile?.socialLinks ?? null
  for (const field of SOCIAL_FIELDS) {
    state[field.key] = toFieldValue(
      field.type,
      social ? (social as unknown as Record<string, unknown>)[field.key] : ''
    )
  }
  return state
}

/** Assembles the write payload from the flat editing state. */
function toPayload(state: FormState, existingId: string): Profile {
  const detail: Record<string, unknown> = { id: existingId || null }
  for (const field of DETAIL_FIELDS) {
    detail[field.key] = fromFieldValue(field.type, state[field.key])
  }
  const socialLinks: Record<string, unknown> = {}
  for (const field of SOCIAL_FIELDS) {
    socialLinks[field.key] = fromFieldValue(field.type, state[field.key])
  }
  return {
    ...(detail as unknown as Profile),
    socialLinks: socialLinks as unknown as SocialLinks,
  }
}

/**
 * The single-document profile editor. Loads `GET /api/admin/profile` (204/404 →
 * blank), edits every field including social links, and upserts via `PUT`. The
 * resume PDF is managed separately by {@link ResumeFileCard} (uploaded, not a
 * URL). Unlike the collection screens this is an inline form, not a dialog.
 */
export function AdminProfilePage() {
  const { toast } = useToast()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [state, setState] = useState<FormState>({})
  const [existingId, setExistingId] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true
    getAdminProfile()
      .then((profile) => {
        if (!active) return
        setState(toForm(profile))
        setExistingId(profile?.id ?? '')
        setStatus('ready')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [])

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
    const clientErrors = validateFields(ALL_FIELDS, state)
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors)
      return
    }
    setSaving(true)
    try {
      const saved = await saveAdminProfile(toPayload(state, existingId))
      setExistingId(saved.id)
      setState(toForm(saved))
      toast({ variant: 'success', title: 'Profile saved' })
    } catch (err) {
      if (err instanceof AdminApiError && Object.keys(err.fieldErrors).length) {
        setErrors(err.fieldErrors)
      } else {
        toast({
          variant: 'error',
          title: 'Save failed',
          description:
            err instanceof AdminApiError ? err.message : 'Please try again.',
        })
      }
    } finally {
      setSaving(false)
    }
  }

  const renderFields = (fields: FieldDef[]) => (
    <div className={FORM_GRID}>
      {fields.map((field) => (
        <div key={field.key} className={cn(isFullWidth(field) && 'sm:col-span-2')}>
          <FormField
            field={field}
            value={state[field.key] ?? ''}
            error={errors[field.key]}
            onChange={(value) => setField(field.key, value)}
          />
        </div>
      ))}
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col gap-2">
        <Badge variant="eyebrow">Profile</Badge>
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="text-muted-foreground max-w-xl">
          The identity, bio, and links shown across the public site.
        </p>
      </div>

      <div className="mt-8">
        <ResumeFileCard />
      </div>

      {status === 'loading' ? (
        <div className="mt-8 flex flex-col gap-4">
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
      ) : status === 'error' ? (
        <Card className="mt-8 flex flex-col items-center gap-4 py-14 text-center">
          <p className="text-muted-foreground text-sm">
            Could not load the profile.
          </p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </Card>
      ) : (
        <form
          className="mt-8 flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault()
            void handleSubmit()
          }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent>{renderFields(DETAIL_FIELDS)}</CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social links</CardTitle>
            </CardHeader>
            <CardContent>{renderFields(SOCIAL_FIELDS)}</CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" disabled={saving}>
              <Save className="size-4" /> {saving ? 'Saving…' : 'Save profile'}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
