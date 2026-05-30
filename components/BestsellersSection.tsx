import Link from 'next/link'
import { getProducts } from '@/lib/shopify'
import { ProductCard } from './shopify/ProductCard'

export default async function BestsellersSection() {
  const products = await getProducts({ first: 6 })

  if (!products.length) return null

  return (
    <section className="bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-xs uppercase tracking-widest text-accent mb-3 block">Bestselling Collection</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-foreground mb-6">
            Curated Favorites
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            Discover the most coveted pieces from the live Shopify catalog. Availability, variants, and pricing update directly from the store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="flex justify-center mt-20">
          <Link href="/shop">
            <button className="px-12 py-4 border-2 border-foreground text-foreground rounded-sm font-medium tracking-wide hover:bg-foreground hover:text-background transition-all">
              View All Dresses & Outerwear
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
