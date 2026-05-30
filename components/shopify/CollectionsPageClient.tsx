'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { ShopifyCollection } from '@/lib/shopify/types'

export function CollectionsPageClient({ collections }: { collections: ShopifyCollection[] }) {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="relative min-h-[60vh] bg-gradient-to-br from-background to-muted flex items-center justify-center pt-24 px-4">
        <motion.div
          className="text-center max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-widest text-accent mb-4 block">Curated Collections</span>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-light leading-tight mb-6 text-foreground">
            Discover <span className="font-semibold">Elegance</span>
          </h1>
          <p className="text-base md:text-lg text-foreground/70 font-light max-w-2xl mx-auto leading-relaxed">
            Explore live Shopify collections, each curated for the modern woman who values timeless luxury.
          </p>
        </motion.div>
      </section>

      <section className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="space-y-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
        >
          {collections.map((collection, index) => {
            const image = collection.image ?? collection.fallbackProductImage

            return (
              <motion.div
                key={collection.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className={`relative h-96 lg:h-[500px] rounded-sm overflow-hidden group cursor-pointer ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                  whileHover={{ scale: 1.02 }}
                >
                  {image ? (
                    <Image
                      src={image.url}
                      alt={image.altText ?? collection.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  ) : (
                    <div className="h-full w-full bg-secondary" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 to-transparent opacity-40" />
                </motion.div>

                <motion.div
                  className={`space-y-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                  initial={{ opacity: 0, x: index % 2 === 1 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="space-y-4">
                    <p className="text-xs uppercase tracking-widest text-accent">
                      {typeof collection.productsCount === 'number'
                        ? `${collection.productsCountIsApproximate ? `${collection.productsCount}+` : collection.productsCount} pieces`
                        : 'Shopify collection'}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground">
                      {collection.title}
                    </h2>
                    <p className="text-lg text-foreground/70 font-light leading-relaxed">
                      {collection.description || 'Discover pieces that transcend seasonality and express the brand through refined Shopify merchandising.'}
                    </p>
                  </div>

                  <Link href={`/collections/${collection.handle}`}>
                    <motion.button
                      className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-sm font-medium tracking-wide hover:opacity-90 transition-opacity"
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Explore {collection.title}
                      <ArrowRight size={16} />
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
