'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { searchProductsQuery } from '@/graphql/shopify'
import { mapProducts } from '@/lib/shopify/mappers'
import type { ShopifyProduct } from '@/lib/shopify/types'
import { getProductPrice } from '@/lib/shopify/utils'

async function searchProductsClient(query: string) {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN
  if (!domain || !token || !query.trim()) return []

  const response = await fetch(`https://${domain.replace(/^https?:\/\//, '')}/api/2026-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({ query: searchProductsQuery, variables: { query, first: 8 } }),
  })
  const json = await response.json()
  if (json.errors?.length) throw new Error(json.errors[0].message)
  return mapProducts(json.data.search)
}

export function SearchDrawer({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState<ShopifyProduct[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!query.trim()) {
      setProducts([])
      return
    }

    const handle = window.setTimeout(async () => {
      try {
        setIsLoading(true)
        setProducts(await searchProductsClient(query))
      } finally {
        setIsLoading(false)
      }
    }, 250)

    return () => window.clearTimeout(handle)
  }, [query])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-serif text-2xl font-light">Search the Collection</SheetTitle>
        </SheetHeader>

        <div className="px-4">
          <div className="flex items-center gap-3 border-b border-border py-4">
            <Search size={18} className="text-foreground/50" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              className="w-full bg-transparent text-lg outline-none placeholder:text-foreground/40"
              autoFocus
            />
          </div>

          <div className="py-6 space-y-5">
            {isLoading && <p className="text-sm text-foreground/60">Searching Shopify...</p>}
            {!isLoading && query && products.length === 0 && <p className="text-sm text-foreground/60">No products found.</p>}
            {products.map((product) => {
              const image = product.featuredImage ?? product.images[0]

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.handle}`}
                  onClick={() => onOpenChange(false)}
                  className="flex gap-4 group"
                >
                  <div className="relative h-24 w-20 overflow-hidden rounded-sm bg-secondary">
                    {image && <Image src={image.url} alt={image.altText ?? product.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" fill sizes="80px" />}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-sm font-medium group-hover:text-accent transition-colors">{product.title}</p>
                    <p className="mt-2 text-sm text-foreground/60">{getProductPrice(product)}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
