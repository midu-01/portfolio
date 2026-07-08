import { api, API_BASE_URL } from '@/lib/api'
import type { Portfolio } from '@/types/portfolio'

/** Fetches the aggregated public portfolio payload. */
export async function getPortfolio(): Promise<Portfolio> {
  const { data } = await api.get<Portfolio>('/api/public/portfolio')
  return data
}

/** Absolute URL that streams the uploaded resume PDF as a download. Only
 *  meaningful when `portfolio.resumeAvailable` is true. */
export function resumeDownloadUrl(): string {
  return `${API_BASE_URL}/api/public/resume`
}
