export type ShopifyMoney = {
  amount: string
  currencyCode: string
}

export type ShopifyImage = {
  url: string
  altText: string | null
  width?: number | null
  height?: number | null
}

export type ShopifyOption = {
  id: string
  name: string
  values: string[]
}

export type ShopifyVariant = {
  id: string
  title: string
  availableForSale: boolean
  selectedOptions: Array<{ name: string; value: string }>
  price: ShopifyMoney
  compareAtPrice?: ShopifyMoney | null
  image?: ShopifyImage | null
}

export type ShopifyProduct = {
  id: string
  handle: string
  title: string
  vendor?: string
  createdAt?: string
  description?: string
  descriptionHtml?: string
  tags: string[]
  availableForSale: boolean
  featuredImage?: ShopifyImage | null
  images: ShopifyImage[]
  priceRange: {
    minVariantPrice: ShopifyMoney
    maxVariantPrice: ShopifyMoney
  }
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoney
    maxVariantPrice: ShopifyMoney
  }
  options: ShopifyOption[]
  variants: ShopifyVariant[]
  collections?: Array<{ id: string; handle: string; title: string }>
  seo?: {
    title?: string | null
    description?: string | null
  }
}

export type ShopifyCollection = {
  id: string
  handle: string
  title: string
  description: string
  image?: ShopifyImage | null
  productsCount?: number
  productsCountIsApproximate?: boolean
  fallbackProductImage?: ShopifyImage | null
}

export type ShopifyFilter = {
  id: string
  label: string
  type: string
  values: Array<{
    id: string
    label: string
    count: number
    input: string
  }>
}

export type ShopifyCartLine = {
  id: string
  quantity: number
  cost: {
    totalAmount: ShopifyMoney
  }
  merchandise: ShopifyVariant & {
    product: {
      id: string
      handle: string
      title: string
      featuredImage?: ShopifyImage | null
    }
  }
}

export type ShopifyCart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: {
    subtotalAmount: ShopifyMoney
    totalAmount: ShopifyMoney
  }
  lines: ShopifyCartLine[]
}

export type PageInfo = {
  hasNextPage: boolean
  endCursor?: string | null
}

export type CollectionProductsResult = {
  collection: ShopifyCollection
  products: ShopifyProduct[]
  filters: ShopifyFilter[]
  pageInfo: PageInfo
}
