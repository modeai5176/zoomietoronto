import type { Metadata } from 'next'
import { getNewestProducts } from '@/lib/shopify'
import { ShopPageClient } from '@/components/shopify/ShopPageClient'

export const metadata: Metadata = {
  title: 'Shop | ZOOMIE TORONTO',
  description: 'Shop the full ZOOMIE TORONTO catalog, sorted by the newest uploaded products first.',
}

export default async function ShopPage() {
  const products = await getNewestProducts(250)

  return <ShopPageClient products={products} />
}
