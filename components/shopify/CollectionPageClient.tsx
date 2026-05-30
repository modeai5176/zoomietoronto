'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { SlidersHorizontal, X } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { CollectionProductsResult } from '@/lib/shopify/types'
import { ProductCard } from './ProductCard'
import { getOptionValues } from '@/lib/shopify/utils'

export function CollectionPageClient({ data, nextPageHref }: { data: CollectionProductsResult; nextPageHref?: string }) {
  const [showFilters, setShowFilters] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState('featured')

  const sizes = useMemo(
    () => Array.from(new Set(data.products.flatMap((product) => getOptionValues(product, 'Size')))),
    [data.products],
  )
  const colors = useMemo(
    () => Array.from(new Set(data.products.flatMap((product) => getOptionValues(product, 'Color')))),
    [data.products],
  )
  const tags = useMemo(
    () => Array.from(new Set(data.products.flatMap((product) => product.tags))).slice(0, 8),
    [data.products],
  )

  const filteredProducts = useMemo(() => {
    const products = data.products.filter((product) => {
      if (selectedSize && !getOptionValues(product, 'Size').includes(selectedSize)) return false
      if (selectedColor && !getOptionValues(product, 'Color').includes(selectedColor)) return false
      if (selectedTag && !product.tags.includes(selectedTag)) return false
      return true
    })

    return [...products].sort((a, b) => {
      const aPrice = Number(a.priceRange.minVariantPrice.amount)
      const bPrice = Number(b.priceRange.minVariantPrice.amount)
      if (sortBy === 'price-low') return aPrice - bPrice
      if (sortBy === 'price-high') return bPrice - aPrice
      if (sortBy === 'newest') return b.id.localeCompare(a.id)
      return 0
    })
  }, [data.products, selectedColor, selectedSize, selectedTag, sortBy])

  const clearFilters = () => {
    setSelectedSize(null)
    setSelectedColor(null)
    setSelectedTag(null)
  }

  const filterContent = (
    <>
      {sizes.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Size</h3>
          <div className="space-y-2">
            {sizes.map((size) => (
              <motion.label key={size} className="flex items-center gap-3 cursor-pointer group" whileHover={{ x: 4 }}>
                <input type="radio" name="size" checked={selectedSize === size} onChange={() => setSelectedSize(selectedSize === size ? null : size)} className="w-4 h-4" />
                <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">{size}</span>
              </motion.label>
            ))}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Color</h3>
          <div className="space-y-2">
            {colors.map((color) => (
              <motion.label key={color} className="flex items-center gap-3 cursor-pointer group" whileHover={{ x: 4 }}>
                <input type="radio" name="color" checked={selectedColor === color} onChange={() => setSelectedColor(selectedColor === color ? null : color)} className="w-4 h-4" />
                <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">{color}</span>
              </motion.label>
            ))}
          </div>
        </div>
      )}

      {tags.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Tags</h3>
          <div className="space-y-2">
            {tags.map((tag) => (
              <motion.label key={tag} className="flex items-center gap-3 cursor-pointer group" whileHover={{ x: 4 }}>
                <input type="radio" name="tag" checked={selectedTag === tag} onChange={() => setSelectedTag(selectedTag === tag ? null : tag)} className="w-4 h-4" />
                <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">{tag}</span>
              </motion.label>
            ))}
          </div>
        </div>
      )}

      <button className="text-sm underline underline-offset-4 text-foreground/70 hover:text-foreground" onClick={clearFilters}>
        Clear filters
      </button>
    </>
  )

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="relative min-h-[40vh] bg-gradient-to-br from-background to-muted flex items-center justify-center pt-24 px-4 mb-12 overflow-hidden">
        {data.collection.image && (
          <Image src={data.collection.image.url} alt={data.collection.image.altText ?? data.collection.title} className="absolute inset-0 h-full w-full object-cover opacity-20" fill sizes="100vw" priority />
        )}
        <motion.div className="text-center relative z-10" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground capitalize">
            {data.collection.title}
          </h1>
          <p className="text-foreground/70 font-light mt-4 max-w-2xl">
            {data.collection.description || `${filteredProducts.length} pieces available`}
          </p>
        </motion.div>
      </section>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <motion.aside className="hidden lg:block space-y-8" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            {filterContent}
          </motion.aside>

          <div className="lg:col-span-3">
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-border rounded-sm mb-6"
              whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            >
              <SlidersHorizontal size={16} />
              Filters
            </motion.button>

            <AnimatePresence>
              {showFilters && (
                <motion.div className="lg:hidden fixed inset-0 z-40 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowFilters(false)}>
                  <motion.div className="absolute bottom-0 left-0 right-0 bg-background p-6 rounded-t-2xl space-y-8 max-h-[80vh] overflow-y-auto" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => setShowFilters(false)} className="absolute top-4 right-4">
                      <X size={20} />
                    </button>
                    {filterContent}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between items-center mb-8">
              <h2 className="text-lg font-light text-foreground">
                Showing {filteredProducts.length} of {data.products.length}
              </h2>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border border-border rounded-sm text-sm bg-background">
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-8" layout>
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} compact />
              ))}
            </motion.div>

            {nextPageHref && (
              <div className="mt-14 flex justify-center">
                <Link href={nextPageHref} className="px-10 py-4 border-2 border-foreground text-foreground rounded-sm font-medium tracking-wide hover:bg-foreground hover:text-background transition-all">
                  Load More
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
