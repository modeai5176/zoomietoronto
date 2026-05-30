'use client'

import { useState } from 'react'
import type { MouseEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import type { ShopifyProduct } from '@/lib/shopify/types'
import { firstAvailableVariant, getColorHex, getOptionValues, getProductCompareAtPrice, getProductPrice } from '@/lib/shopify/utils'
import { useCart } from './CartProvider'
import { useWishlist } from '@/hooks/use-wishlist'

export function ProductCard({
  product,
  index = 0,
  compact = false,
}: {
  product: ShopifyProduct
  index?: number
  compact?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)
  const { addToCart, isLoading } = useCart()
  const wishlist = useWishlist()
  const images = product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : []
  const primaryImage = images[0]
  const hoverImage = images[1] ?? primaryImage
  const variant = firstAvailableVariant(product)
  const colors = getOptionValues(product, 'Color')
  const compareAtPrice = getProductCompareAtPrice(product)

  const quickAdd = async (event: MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    if (variant?.id) await addToCart(variant.id, 1)
  }

  const toggleWishlist = (event: MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    wishlist.toggle(product.handle)
  }

  return (
    <Link href={`/products/${product.handle}`}>
      <motion.div
        className="group cursor-pointer"
        initial={{ opacity: 1, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        viewport={{ once: true }}
      >
        <div
          className="relative mb-5 overflow-hidden bg-secondary rounded-sm"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={`relative overflow-hidden ${compact ? 'h-80' : 'h-[450px]'}`}>
            {primaryImage ? (
              <Image
                src={(isHovered ? hoverImage : primaryImage)?.url}
                alt={(isHovered ? hoverImage : primaryImage)?.altText ?? product.title}
                className="w-full h-full object-cover"
                fill
                sizes={compact ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
                priority={index < 3}
              />
            ) : (
              <div className="h-full w-full bg-muted" />
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />

            <motion.div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
              initial={false}
            >
              <button
                className="w-full bg-white text-primary py-3 rounded-sm font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-amber-50 transition-colors disabled:opacity-60"
                onClick={quickAdd}
                disabled={!variant?.availableForSale || isLoading}
              >
                <ShoppingCart size={16} />
                {variant?.availableForSale ? 'Add to Cart' : 'Sold Out'}
              </button>
            </motion.div>
          </div>

          <motion.button
            className="absolute top-4 right-4 bg-white rounded-full p-2.5 shadow-lg hover:shadow-xl transition-all"
            onClick={toggleWishlist}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Save to wishlist"
          >
            <Heart
              size={18}
              className={wishlist.isWishlisted(product.handle) ? 'fill-red-500 text-red-500' : 'text-foreground'}
            />
          </motion.button>

          <div className="absolute top-4 left-4 bg-white text-foreground px-3 py-1.5 rounded-sm text-xs font-medium tracking-wide">
            {product.availableForSale ? product.tags[0] ?? 'Available' : 'Sold Out'}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5">
              {product.vendor || product.tags[0] || 'ZOOMIE'}
            </p>
            <h3 className="text-sm font-medium text-foreground leading-snug group-hover:text-primary transition-colors">
              {product.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} className="fill-accent text-accent" />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">Verified Shopify product</span>
          </div>

          {colors.length > 0 && (
            <div className="flex gap-2">
              {colors.slice(0, 5).map((color) => (
                <motion.span
                  key={color}
                  className="w-5 h-5 rounded-full border-2 border-muted hover:border-foreground transition-all"
                  style={{ backgroundColor: getColorHex(color) }}
                  whileHover={{ scale: 1.15 }}
                  title={color}
                />
              ))}
            </div>
          )}

          <div className="flex items-baseline gap-2 pt-1">
            <p className="text-lg font-medium text-foreground">{getProductPrice(product)}</p>
            {compareAtPrice && <p className="text-sm text-foreground/50 line-through">{compareAtPrice}</p>}
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
