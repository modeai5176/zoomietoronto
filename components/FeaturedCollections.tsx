import { getCollections } from '@/lib/shopify'
import { FeaturedCollectionsClient } from './shopify/FeaturedCollectionsClient'

export default async function FeaturedCollections() {
  const collections = await getCollections(6)

  return <FeaturedCollectionsClient collections={collections} />
}
