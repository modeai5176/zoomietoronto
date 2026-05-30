'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { ShopifyCollection } from '@/lib/shopify/types'

function getCollectionImage(collection: ShopifyCollection) {
  return collection.image ?? collection.fallbackProductImage
}

export function FeaturedCollectionsClient({ collections }: { collections: ShopifyCollection[] }) {
  const displayCollections = collections.slice(0, 6)
  const [activeIndex, setActiveIndex] = useState(0)

  if (!displayCollections.length) return null

  return (
    <section className="bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground mb-4">
            Featured Collections
          </h2>
          <div className="w-12 h-0.5 bg-accent" />
        </motion.div>

        <div className="flex h-[34rem] w-full overflow-hidden rounded-lg border border-border bg-secondary/30">
          {displayCollections.map((collection, index) => {
            const image = getCollectionImage(collection)
            const isActive = activeIndex === index

            return (
              <motion.div
                key={collection.id}
                layout
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveIndex(index)
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                className="relative isolate h-full cursor-pointer overflow-hidden border-l border-white/30 text-left outline-none first:border-l-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                style={{
                  flex: isActive ? '1 1 72%' : '0 0 clamp(3.75rem, 7vw, 5.5rem)',
                  transition: 'flex-basis 650ms cubic-bezier(0.22, 1, 0.36, 1), flex-grow 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {image ? (
                  <Image
                    src={image.url}
                    alt={image.altText ?? collection.title}
                    fill
                    sizes={isActive ? '(min-width: 1024px) 70vw, 75vw' : '96px'}
                    className="object-cover"
                    priority={index === 0}
                  />
                ) : (
                  <div className="absolute inset-0 bg-muted" />
                )}

                <div
                  className={`absolute inset-0 transition-colors duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/75 via-black/35 to-black/20'
                      : 'bg-black/55 hover:bg-black/45'
                  }`}
                />

                {!isActive && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <span
                      className="text-xs font-semibold uppercase text-white tracking-[0.22em] whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {collection.title}
                    </span>
                  </div>
                )}

                {isActive && (
                  <motion.div
                    className="absolute inset-x-0 bottom-0 z-10 max-w-2xl p-6 text-white sm:p-8 lg:p-10"
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
                  >
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-white/70">
                      Collection {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mb-4 text-4xl font-serif font-semibold leading-tight sm:text-5xl lg:text-6xl">
                      {collection.title}
                    </h3>
                    <p className="mb-7 max-w-xl text-sm leading-7 text-white/82 sm:text-base">
                      {collection.description || 'A curated edit from the Zoomie Toronto catalog.'}
                    </p>
                    <Link
                      href={`/collections/${collection.handle}`}
                      className="inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-medium uppercase tracking-[0.16em] text-black transition-colors hover:bg-white/88"
                      onClick={(event) => event.stopPropagation()}
                    >
                      Explore
                      <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
