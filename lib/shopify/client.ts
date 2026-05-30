const API_VERSION = '2026-01'

type ShopifyFetchOptions<TVariables> = {
  query: string
  variables?: TVariables
  cache?: RequestCache
  revalidate?: number
}

type ShopifyResponse<TData> = {
  data?: TData
  errors?: Array<{ message: string }>
}

export function hasShopifyCredentials() {
  return Boolean(process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN && process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN)
}

export async function shopifyFetch<TData, TVariables = Record<string, unknown>>({
  query,
  variables,
  cache = 'force-cache',
  revalidate = 300,
}: ShopifyFetchOptions<TVariables>): Promise<TData> {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN

  if (!domain || !token) {
    throw new Error('Missing NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN or NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN.')
  }

  const endpoint = `https://${domain.replace(/^https?:\/\//, '')}/api/${API_VERSION}/graphql.json`

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({ query, variables }),
    cache,
    next: cache === 'no-store' ? undefined : { revalidate },
  })

  if (!response.ok) {
    throw new Error(`Shopify Storefront API request failed: ${response.status} ${response.statusText}`)
  }

  const json = (await response.json()) as ShopifyResponse<TData>

  if (json.errors?.length) {
    throw new Error(json.errors.map((error) => error.message).join('\n'))
  }

  if (!json.data) {
    throw new Error('Shopify Storefront API returned no data.')
  }

  return json.data
}
