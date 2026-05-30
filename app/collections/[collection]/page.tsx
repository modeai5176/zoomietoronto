import { notFound } from 'next/navigation'
import { getCollectionProducts } from '@/lib/shopify'
import { CollectionPageClient } from '@/components/shopify/CollectionPageClient'

const sortMap: Record<string, { sortKey: 'COLLECTION_DEFAULT' | 'CREATED' | 'PRICE' | 'TITLE' | 'BEST_SELLING'; reverse?: boolean }> = {
  featured: { sortKey: 'COLLECTION_DEFAULT' },
  newest: { sortKey: 'CREATED', reverse: true },
  'price-low': { sortKey: 'PRICE' },
  'price-high': { sortKey: 'PRICE', reverse: true },
  title: { sortKey: 'TITLE' },
  best: { sortKey: 'BEST_SELLING' },
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ collection: string }>
  searchParams: Promise<{ after?: string; sort?: string }>
}) {
  const { collection } = await params
  const { after, sort = 'featured' } = await searchParams
  const sortConfig = sortMap[sort] ?? sortMap.featured
  const data = await getCollectionProducts({
    handle: collection,
    first: 12,
    after,
    sortKey: sortConfig.sortKey,
    reverse: Boolean(sortConfig.reverse),
  })

  if (!data) notFound()

  const nextPageHref = data.pageInfo.hasNextPage && data.pageInfo.endCursor
    ? `/collections/${collection}?after=${encodeURIComponent(data.pageInfo.endCursor)}&sort=${sort}`
    : undefined

  return <CollectionPageClient data={data} nextPageHref={nextPageHref} />
}
