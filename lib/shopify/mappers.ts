import type {
  CollectionProductsResult,
  PageInfo,
  ShopifyCart,
  ShopifyCollection,
  ShopifyFilter,
  ShopifyImage,
  ShopifyProduct,
} from './types'

type Edge<T> = { node: T }
type Connection<T> = { edges?: Array<Edge<T>> }

function nodes<T>(connection?: Connection<T> | null): T[] {
  return connection?.edges?.map((edge) => edge.node) ?? []
}

export function mapProduct(product: any): ShopifyProduct {
  return {
    ...product,
    images: nodes<ShopifyImage>(product.images ?? product.cardImages),
    variants: nodes(product.variants),
    collections: nodes(product.collections),
  }
}

export function mapCollection(collection: any): ShopifyCollection {
  const productEdges = collection.products?.edges ?? []

  return {
    id: collection.id,
    handle: collection.handle,
    title: collection.title,
    description: collection.description ?? '',
    image: collection.image ?? null,
    fallbackProductImage: nodes<any>(collection.products)[0]?.featuredImage ?? null,
    productsCount: productEdges.length,
    productsCountIsApproximate: Boolean(collection.products?.pageInfo?.hasNextPage),
  }
}

export function mapCollections(connection: Connection<any>): ShopifyCollection[] {
  return nodes(connection).map(mapCollection)
}

export function mapProducts(connection: Connection<any>): ShopifyProduct[] {
  return nodes(connection).map(mapProduct)
}

export function mapCollectionProducts(collection: any): CollectionProductsResult | null {
  if (!collection) return null

  return {
    collection: mapCollection(collection),
    products: mapProducts(collection.products),
    filters: (collection.products?.filters ?? []) as ShopifyFilter[],
    pageInfo: (collection.products?.pageInfo ?? { hasNextPage: false, endCursor: null }) as PageInfo,
  }
}

export function mapCart(cart: any): ShopifyCart | null {
  if (!cart) return null

  return {
    ...cart,
    lines: nodes(cart.lines),
  }
}
