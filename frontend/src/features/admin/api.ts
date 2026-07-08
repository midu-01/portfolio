import { isAxiosError } from 'axios'

import { api } from '@/lib/api'
import type { MessageResponse } from '@/features/contact/api'
import type { Profile } from '@/types/portfolio'

/** Shape of the backend's uniform error body (`com.portfolio.dto.ApiError`). */
interface ApiErrorBody {
  status: number
  message: string
  fieldErrors?: Record<string, string> | null
}

/**
 * An admin request failure. `fieldErrors` maps rejected field names to their
 * messages on a 400; `status` carries the HTTP code when there was a response.
 */
export class AdminApiError extends Error {
  status?: number
  fieldErrors: Record<string, string>

  constructor(
    message: string,
    status?: number,
    fieldErrors: Record<string, string> = {}
  ) {
    super(message)
    this.name = 'AdminApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

/** Normalises any thrown error into an {@link AdminApiError}. */
function toAdminError(err: unknown, fallback: string): AdminApiError {
  if (isAxiosError<ApiErrorBody>(err) && err.response) {
    const body = err.response.data
    return new AdminApiError(
      body?.message || fallback,
      err.response.status,
      body?.fieldErrors ?? {}
    )
  }
  return new AdminApiError('Could not reach the server. Please try again.')
}

/**
 * The five operations every reorderable admin collection exposes. `T` is the
 * DTO type (e.g. `Project`); it carries `id` and `order` like the backend DTOs.
 */
export interface CrudApi<T> {
  list: () => Promise<T[]>
  create: (payload: T) => Promise<T>
  update: (id: string, payload: T) => Promise<T>
  remove: (id: string) => Promise<void>
  reorder: (ids: string[]) => Promise<void>
}

/**
 * Builds a typed CRUD client for an `/api/admin/<path>` collection. Every
 * method funnels errors through {@link AdminApiError} so callers get a uniform
 * `{ message, fieldErrors }` surface.
 */
export function createCrudApi<T extends { id: string }>(
  path: string
): CrudApi<T> {
  const base = `/api/admin/${path}`
  return {
    async list() {
      try {
        const { data } = await api.get<T[]>(base)
        return data
      } catch (err) {
        throw toAdminError(err, 'Could not load this collection.')
      }
    },
    async create(payload) {
      try {
        const { data } = await api.post<T>(base, payload)
        return data
      } catch (err) {
        throw toAdminError(err, 'Could not create this item.')
      }
    },
    async update(id, payload) {
      try {
        const { data } = await api.put<T>(`${base}/${id}`, payload)
        return data
      } catch (err) {
        throw toAdminError(err, 'Could not save this item.')
      }
    },
    async remove(id) {
      try {
        await api.delete(`${base}/${id}`)
      } catch (err) {
        throw toAdminError(err, 'Could not delete this item.')
      }
    },
    async reorder(ids) {
      try {
        await api.put(`${base}/reorder`, { ids })
      } catch (err) {
        throw toAdminError(err, 'Could not save the new order.')
      }
    },
  }
}

// --- Profile (single-document; PUT upserts, no create/delete) ----------------

/** Loads the single profile document, or `null` if none has been seeded. */
export async function getAdminProfile(): Promise<Profile | null> {
  try {
    const { data } = await api.get<Profile>('/api/admin/profile')
    return data
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 404) return null
    throw toAdminError(err, 'Could not load the profile.')
  }
}

/** Upserts the profile document. */
export async function saveAdminProfile(payload: Profile): Promise<Profile> {
  try {
    const { data } = await api.put<Profile>('/api/admin/profile', payload)
    return data
  } catch (err) {
    throw toAdminError(err, 'Could not save the profile.')
  }
}

// --- Resume file (single stored PDF; upload replaces, delete clears) ----------

/** Metadata for the stored resume (mirrors backend `ResumeMetadata`). */
export interface ResumeMetadata {
  filename: string
  size: number
  uploadedAt: string
}

/** Loads the stored resume's metadata, or `null` if none has been uploaded. */
export async function getResumeMeta(): Promise<ResumeMetadata | null> {
  try {
    const { data } = await api.get<ResumeMetadata>('/api/admin/resume')
    return data
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 404) return null
    throw toAdminError(err, 'Could not load the resume.')
  }
}

/** Uploads (or replaces) the resume PDF. */
export async function uploadResume(file: File): Promise<ResumeMetadata> {
  const form = new FormData()
  form.append('file', file)
  try {
    // Override the instance's default JSON content type so axios sends the
    // multipart body; the browser fills in the boundary.
    const { data } = await api.post<ResumeMetadata>('/api/admin/resume', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  } catch (err) {
    throw toAdminError(err, 'Could not upload the resume.')
  }
}

/** Removes the stored resume. */
export async function deleteResume(): Promise<void> {
  try {
    await api.delete('/api/admin/resume')
  } catch (err) {
    throw toAdminError(err, 'Could not delete the resume.')
  }
}

// --- Messages inbox ----------------------------------------------------------

/** Lists contact-form submissions, newest first. */
export async function listMessages(): Promise<MessageResponse[]> {
  try {
    const { data } = await api.get<MessageResponse[]>('/api/admin/messages')
    return data
  } catch (err) {
    throw toAdminError(err, 'Could not load messages.')
  }
}

/** Marks a message read. */
export async function markMessageRead(id: string): Promise<MessageResponse> {
  try {
    const { data } = await api.patch<MessageResponse>(
      `/api/admin/messages/${id}/read`
    )
    return data
  } catch (err) {
    throw toAdminError(err, 'Could not update the message.')
  }
}

/** Deletes a message. */
export async function deleteMessage(id: string): Promise<void> {
  try {
    await api.delete(`/api/admin/messages/${id}`)
  } catch (err) {
    throw toAdminError(err, 'Could not delete the message.')
  }
}
