import {
  addCartLinesMutation,
  createCartMutation,
  getCartQuery,
  getCollectionProductsQuery,
  getCollectionsQuery,
  getProductQuery,
  getProductRecommendationsQuery,
  getProductsQuery,
  removeCartLinesMutation,
  searchProductsQuery,
  updateCartLinesMutation,
} from '@/graphql/shopify'
import { hasShopifyCredentials, shopifyFetch } from './client'
import { mapCart, mapCollectionProducts, mapCollections, mapProduct, mapProducts } from './mappers'
import type { CollectionProductsResult, ShopifyCart, ShopifyCollection, ShopifyProduct } from './types'

export { hasShopifyCredentials }

export async function getCollections(first = 20): Promise<ShopifyCollection[]> {
  if (!hasShopifyCredentials()) return []

  const data = await shopifyFetch<{ collections: any }, { first: number }>({
    query: getCollectionsQuery,
    variables: { first },
    revalidate: 600,
  })

  return mapCollections(data.collections)
}

export async function getProducts({
  first = 12,
  after,
  sortKey = 'BEST_SELLING',
  reverse = false,
}: {
  first?: number
  after?: string
  sortKey?: 'BEST_SELLING' | 'CREATED_AT' | 'ID' | 'PRICE' | 'PRODUCT_TYPE' | 'RELEVANCE' | 'TITLE' | 'UPDATED_AT' | 'VENDOR'
  reverse?: boolean
} = {}): Promise<ShopifyProduct[]> {
  if (!hasShopifyCredentials()) return []

  const data = await shopifyFetch<{ products: any }, Record<string, unknown>>({
    query: getProductsQuery,
    variables: { first, after, sortKey, reverse },
    revalidate: 300,
  })

  return mapProducts(data.products)
}

export async function getNewestProducts(limit = 250): Promise<ShopifyProduct[]> {
  if (!hasShopifyCredentials()) return []

  const products: ShopifyProduct[] = []
  let after: string | undefined
  const pageSize = Math.min(limit, 100)

  do {
    const data = await shopifyFetch<{ products: any }, Record<string, unknown>>({
      query: getProductsQuery,
      variables: { first: pageSize, after, sortKey: 'CREATED_AT', reverse: true },
      revalidate: 300,
    })

    products.push(...mapProducts(data.products))
    after = data.products?.pageInfo?.hasNextPage ? data.products.pageInfo.endCursor : undefined
  } while (after && products.length < limit)

  return products.slice(0, limit)
}

export async function getCollectionProducts({
  handle,
  first = 12,
  after,
  sortKey = 'COLLECTION_DEFAULT',
  reverse = false,
  filters,
}: {
  handle: string
  first?: number
  after?: string
  sortKey?: 'COLLECTION_DEFAULT' | 'BEST_SELLING' | 'CREATED' | 'ID' | 'MANUAL' | 'PRICE' | 'RELEVANCE' | 'TITLE'
  reverse?: boolean
  filters?: Array<Record<string, unknown>>
}): Promise<CollectionProductsResult | null> {
  if (!hasShopifyCredentials()) return null

  const data = await shopifyFetch<{ collection: any }, Record<string, unknown>>({
    query: getCollectionProductsQuery,
    variables: { handle, first, after, sortKey, reverse, filters },
    revalidate: 300,
  })

  return mapCollectionProducts(data.collection)
}

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  if (!hasShopifyCredentials()) return null

  const data = await shopifyFetch<{ product: any }, { handle: string }>({
    query: getProductQuery,
    variables: { handle },
    revalidate: 300,
  })

  return data.product ? mapProduct(data.product) : null
}

export async function getProductRecommendations(productId: string): Promise<ShopifyProduct[]> {
  if (!hasShopifyCredentials()) return []

  const data = await shopifyFetch<{ productRecommendations: any[] }, { productId: string }>({
    query: getProductRecommendationsQuery,
    variables: { productId },
    revalidate: 300,
  })

  return data.productRecommendations.filter(Boolean).map(mapProduct)
}

export async function searchProducts(query: string, first = 8): Promise<ShopifyProduct[]> {
  if (!hasShopifyCredentials() || !query.trim()) return []

  const data = await shopifyFetch<{ search: any }, { query: string; first: number }>({
    query: searchProductsQuery,
    variables: { query, first },
    revalidate: 120,
  })

  return mapProducts(data.search)
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const data = await shopifyFetch<{ cart: any }, { cartId: string }>({
    query: getCartQuery,
    variables: { cartId },
    cache: 'no-store',
  })

  return mapCart(data.cart)
}

export async function createCart(lines?: Array<{ merchandiseId: string; quantity: number }>): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartCreate: { cart: any; userErrors: Array<{ message: string }> } }, { lines?: Array<{ merchandiseId: string; quantity: number }> }>({
    query: createCartMutation,
    variables: { lines },
    cache: 'no-store',
  })

  if (data.cartCreate.userErrors.length) {
    throw new Error(data.cartCreate.userErrors.map((error) => error.message).join('\n'))
  }

  const cart = mapCart(data.cartCreate.cart)
  if (!cart) throw new Error('Unable to create Shopify cart.')
  return cart
}

export async function addCartLines(cartId: string, lines: Array<{ merchandiseId: string; quantity: number }>): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: any; userErrors: Array<{ message: string }> } }, Record<string, unknown>>({
    query: addCartLinesMutation,
    variables: { cartId, lines },
    cache: 'no-store',
  })

  if (data.cartLinesAdd.userErrors.length) {
    throw new Error(data.cartLinesAdd.userErrors.map((error) => error.message).join('\n'))
  }

  const cart = mapCart(data.cartLinesAdd.cart)
  if (!cart) throw new Error('Unable to update Shopify cart.')
  return cart
}

export async function updateCartLines(cartId: string, lines: Array<{ id: string; quantity: number }>): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: any; userErrors: Array<{ message: string }> } }, Record<string, unknown>>({
    query: updateCartLinesMutation,
    variables: { cartId, lines },
    cache: 'no-store',
  })

  if (data.cartLinesUpdate.userErrors.length) {
    throw new Error(data.cartLinesUpdate.userErrors.map((error) => error.message).join('\n'))
  }

  const cart = mapCart(data.cartLinesUpdate.cart)
  if (!cart) throw new Error('Unable to update Shopify cart.')
  return cart
}

export async function removeCartLines(cartId: string, lineIds: string[]): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: any; userErrors: Array<{ message: string }> } }, Record<string, unknown>>({
    query: removeCartLinesMutation,
    variables: { cartId, lineIds },
    cache: 'no-store',
  })

  if (data.cartLinesRemove.userErrors.length) {
    throw new Error(data.cartLinesRemove.userErrors.map((error) => error.message).join('\n'))
  }

  const cart = mapCart(data.cartLinesRemove.cart)
  if (!cart) throw new Error('Unable to update Shopify cart.')
  return cart
}
