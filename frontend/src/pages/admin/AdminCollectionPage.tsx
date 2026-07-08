import { ResourceListPage } from '@/features/admin/ResourceListPage'
import { RESOURCES } from '@/features/admin/resources'
import { NotFoundPage } from '@/pages/NotFoundPage'

/**
 * Resolves a reorderable collection screen from its route segment and renders
 * the generic {@link ResourceListPage} for it. Unknown segments fall through to
 * the 404 page (shouldn't happen — segments come from `ADMIN_NAV`).
 */
export function AdminCollectionPage({ segment }: { segment: string }) {
  const config = RESOURCES[segment]
  if (!config) return <NotFoundPage />
  return <ResourceListPage config={config} />
}
