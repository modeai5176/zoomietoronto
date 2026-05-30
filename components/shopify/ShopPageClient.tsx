'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { ShopifyProduct } from '@/lib/shopify/types'
import { getOptionValues } from '@/lib/shopify/utils'
import { ProductCard } from './ProductCard'

function formatUploadDate(date?: string) {
  if (!date) return 'Recently uploaded'

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

export function ShopPageClient({ products }: { products: ShopifyProduct[] }) {
  const [showFilters, setShowFilters] = useState(false)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [availability, setAvailability] = useState<'all' | 'available' | 'sold-out'>('all')

  const colors = useMemo(
    () => Array.from(new Set(products.flatMap((product) => getOptionValues(product, 'Color')))).slice(0, 12),
    [products],
  )
  const sizes = useMemo(
    () => Array.from(new Set(products.flatMap((product) => getOptionValues(product, 'Size')))).slice(0, 12),
    [products],
  )
  const tags = useMemo(
    () => Array.from(new Set(products.flatMap((product) => product.tags))).slice(0, 10),
    [products],
  )

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedColor && !getOptionValues(product, 'Color').includes(selectedColor)) return false
      if (selectedSize && !getOptionValues(product, 'Size').includes(selectedSize)) return false
      if (selectedTag && !product.tags.includes(selectedTag)) return false
      if (availability === 'available' && !product.availableForSale) return false
      if (availability === 'sold-out' && product.availableForSale) return false
      return true
    })
  }, [availability, products, selectedColor, selectedSize, selectedTag])

  const clearFilters = () => {
    setSelectedColor(null)
    setSelectedSize(null)
    setSelectedTag(null)
    setAvailability('all')
  }

  const filterGroup = (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-accent mb-4">Availability</p>
        <div className="grid grid-cols-3 gap-2">
          {(['all', 'available', 'sold-out'] as const).map((value) => (
            <button
              key={value}
              onClick={() => setAvailability(value)}
              className={`h-10 rounded-sm border text-xs uppercase tracking-wide transition-colors ${
                availability === value
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-background text-foreground/70 hover:text-foreground'
              }`}
            >
              {value === 'sold-out' ? 'Sold' : value}
            </button>
          ))}
        </div>
      </div>

      {colors.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-widest text-accent mb-4">Color</p>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(selectedColor === color ? null : color)}
                className={`px-3 py-2 rounded-sm border text-xs transition-colors ${
                  selectedColor === color ? 'border-foreground bg-foreground text-background' : 'border-border text-foreground/70 hover:text-foreground'
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      )}

      {sizes.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-widest text-accent mb-4">Size</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                className={`min-w-10 px-3 py-2 rounded-sm border text-xs transition-colors ${
                  selectedSize === size ? 'border-foreground bg-foreground text-background' : 'border-border text-foreground/70 hover:text-foreground'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {tags.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-widest text-accent mb-4">Edit</p>
          <div className="space-y-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`block w-full rounded-sm border px-3 py-2 text-left text-sm transition-colors ${
                  selectedTag === tag ? 'border-foreground bg-foreground text-background' : 'border-border text-foreground/70 hover:text-foreground'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      <button className="text-sm underline underline-offset-4 text-foreground/70 hover:text-foreground" onClick={clearFilters}>
        Clear filters
      </button>
    </div>
  )

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="absolute inset-x-0 top-0 h-px bg-border" />
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-5xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-none text-foreground">
              Runway <span className="font-semibold italic">Ready</span>, Street <span className="font-semibold">Desired</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg font-light leading-relaxed text-foreground/70">
              Explore the latest drops, statement silhouettes, and refined everyday pieces from ZOOMIE TORONTO.
            </p>
          </motion.div>
        </div>
      </section>

      {/* <section className="border-y border-border bg-secondary/40">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={() => setShowFilters(true)}
              className="inline-flex w-fit items-center gap-2 rounded-sm border border-border bg-background px-4 py-2 text-sm lg:hidden"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
            <p className="text-sm text-foreground/70">
              Showing {filteredProducts.length} of {products.length} products, sorted by upload date.
            </p>
            <div className="inline-flex w-fit items-center gap-2 rounded-sm border border-border bg-background px-4 py-2 text-sm text-foreground/70">
              Newest first
              <ChevronDown size={15} />
            </div>
          </div>
        </div>
      </section> */}

      <section className="container max-w-7xl mx-auto px-4 sm:px-6 lg:-mt-10 lg:px-8 py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <motion.aside
            className="hidden lg:block sticky top-28 h-fit border-r border-border pr-8"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {filterGroup}
          </motion.aside>

          <motion.div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3" layout>
            {filteredProducts.map((product, index) => (
              <div key={product.id}>
                <ProductCard product={product} index={index} compact />
                <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">
                  Uploaded {formatUploadDate(product.createdAt)}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFilters(false)}
          >
            <motion.div
              className="absolute bottom-0 left-0 right-0 max-h-[84vh] overflow-y-auto rounded-t-lg bg-background p-6"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-8 flex items-center justify-between">
                <p className="text-sm uppercase tracking-widest">Filters</p>
                <button onClick={() => setShowFilters(false)} aria-label="Close filters">
                  <X size={20} />
                </button>
              </div>
              {filterGroup}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
