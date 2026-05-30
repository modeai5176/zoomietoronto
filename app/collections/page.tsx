import { getCollections } from '@/lib/shopify'
import { CollectionsPageClient } from '@/components/shopify/CollectionsPageClient'

export default async function CollectionsPage() {
  const collections = await getCollections(24)

  return <CollectionsPageClient collections={collections} />
}
