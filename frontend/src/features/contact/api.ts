import { isAxiosError } from 'axios'

import { api } from '@/lib/api'

/** Visitor-supplied contact form fields (mirrors backend `MessageRequest`). */
export interface MessageRequest {
  name: string
  email: string
  message: string
}

/** Server response for a created message (mirrors backend `MessageResponse`). */
export interface MessageResponse {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
  read: boolean
}

/**
 * Shape of the backend's uniform error body (`com.portfolio.dto.ApiError`).
 * On a 400 validation failure, `fieldErrors` maps each rejected field name to
 * its message.
 */
interface ApiError {
  status: number
  message: string
  fieldErrors?: Record<string, string> | null
}

/** A submission failure carrying any per-field validation messages. */
export class ContactError extends Error {
  fieldErrors: Record<string, string>

  constructor(message: string, fieldErrors: Record<string, string> = {}) {
    super(message)
    this.name = 'ContactError'
    this.fieldErrors = fieldErrors
  }
}

/**
 * Posts the contact form to `POST /api/public/messages`. Resolves with the
 * created message on 201; throws a {@link ContactError} (with `fieldErrors`
 * when the server returned a 400) otherwise.
 */
export async function sendMessage(
  payload: MessageRequest
): Promise<MessageResponse> {
  try {
    const { data } = await api.post<MessageResponse>(
      '/api/public/messages',
      payload
    )
    return data
  } catch (err) {
    if (isAxiosError<ApiError>(err) && err.response) {
      const body = err.response.data
      throw new ContactError(
        body?.message || 'Something went wrong. Please try again.',
        body?.fieldErrors ?? {}
      )
    }
    throw new ContactError(
      'Could not reach the server. Please try again.'
    )
  }
}
