import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, getProductRecommendations } from '@/lib/shopify'
import { ProductPageClient } from '@/components/shopify/ProductPageClient'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) return {}

  return {
    title: product.seo?.title ?? product.title,
    description: product.seo?.description ?? product.description,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) notFound()

  const relatedProducts = await getProductRecommendations(product.id)

  return <ProductPageClient product={product} relatedProducts={relatedProducts} />
}
