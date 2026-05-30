'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Share2, Truck, RotateCcw, Shield, ChevronDown, Star, ImageIcon } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { ShopifyProduct } from '@/lib/shopify/types'
import { findVariantByOptions, firstAvailableVariant, formatMoney, getColorHex, getProductCompareAtPrice, getProductPrice } from '@/lib/shopify/utils'
import { ProductCard } from './ProductCard'
import { useCart } from './CartProvider'
import { useWishlist } from '@/hooks/use-wishlist'
import { useRecentlyViewed } from '@/hooks/use-recently-viewed'

export function ProductPageClient({
  product,
  relatedProducts,
}: {
  product: ShopifyProduct
  relatedProducts: ShopifyProduct[]
}) {
  const defaultVariant = firstAvailableVariant(product)
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    Object.fromEntries((defaultVariant?.selectedOptions ?? product.options.map((option) => ({ name: option.name, value: option.values[0] }))).map((option) => [option.name, option.value])),
  )
  const [quantity, setQuantity] = useState(1)
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const { addToCart, isLoading } = useCart()
  const wishlist = useWishlist()
  useRecentlyViewed(product.handle)

  const selectedVariant = useMemo(
    () => findVariantByOptions(product.variants, selectedOptions) ?? defaultVariant,
    [defaultVariant, product.variants, selectedOptions],
  )

  const images = useMemo(() => {
    const gallery = product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : []
    const variantImage = selectedVariant?.image
    if (!variantImage) return gallery
    return [variantImage, ...gallery.filter((image) => image.url !== variantImage.url)]
  }, [product.featuredImage, product.images, selectedVariant?.image])

  const compareAtPrice = selectedVariant?.compareAtPrice ? formatMoney(selectedVariant.compareAtPrice) : getProductCompareAtPrice(product)
  const price = selectedVariant?.price ? formatMoney(selectedVariant.price) : getProductPrice(product)
  const isDiscounted = selectedVariant?.compareAtPrice && Number(selectedVariant.compareAtPrice.amount) > Number(selectedVariant.price.amount)

  const updateOption = (name: string, value: string) => {
    setSelectedOptions((current) => ({ ...current, [name]: value }))
  }

  const handleAddToCart = async () => {
    if (selectedVariant?.id) await addToCart(selectedVariant.id, quantity)
  }

  const details = [
    { title: 'Product Details', content: product.description || 'Full product details are managed in Shopify.' },
    { title: 'Materials & Care', content: product.tags.length ? product.tags.join(', ') : 'Care and material notes are managed in Shopify tags or product description.' },
    { title: 'Shipping & Returns', content: 'Checkout, taxes, shipping rates, and payment are handled securely by Shopify.' },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-24">
        <motion.div className="flex items-center gap-2 text-sm text-foreground/70 mb-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-foreground transition-colors">Collections</Link>
          <span>/</span>
          <span>{product.title}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <motion.div className="space-y-6" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <motion.div className="relative h-[500px] lg:h-[700px] rounded-sm overflow-hidden cursor-zoom-in group" whileHover={{ scale: 1.02 }}>
              {images[selectedImage] ? (
                <Image
                  src={images[selectedImage].url}
                  alt={images[selectedImage].altText ?? product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority
                />
              ) : (
                <div className="h-full w-full bg-secondary" />
              )}
              <motion.button className="absolute top-4 right-4 p-3 bg-white/90 rounded-full" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <ImageIcon size={20} className="text-foreground" />
              </motion.button>
            </motion.div>

            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto">
                {images.map((image, index) => (
                  <motion.button
                    key={`${image.url}-${index}`}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-24 rounded-sm overflow-hidden border-2 transition-all flex-shrink-0 ${selectedImage === index ? 'border-foreground' : 'border-border'}`}
                    whileHover={{ opacity: 0.7 }}
                  >
                    <Image src={image.url} alt={image.altText ?? `View ${index + 1}`} className="w-full h-full object-cover" fill sizes="80px" />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div className="space-y-8" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-light text-foreground">{product.title}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-foreground text-foreground" />
                  ))}
                </div>
                <span className="text-sm text-foreground/70">
                  {product.availableForSale ? 'Available from Shopify' : 'Sold out'}
                </span>
              </div>
            </div>

            <div className="space-y-3 pb-6 border-b border-border">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-foreground">{price}</span>
                {compareAtPrice && <span className="text-lg text-foreground/50 line-through">{compareAtPrice}</span>}
              </div>
              {isDiscounted && selectedVariant?.compareAtPrice && (
                <p className="text-sm text-accent font-medium">
                  Save {formatMoney({ amount: String(Number(selectedVariant.compareAtPrice.amount) - Number(selectedVariant.price.amount)), currencyCode: selectedVariant.price.currencyCode })}
                </p>
              )}
            </div>

            <p className="text-base text-foreground/80 font-light leading-relaxed">{product.description}</p>

            {product.tags.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {product.tags.slice(0, 6).map((tag, index) => (
                  <motion.div key={tag} className="text-sm text-foreground/70 font-light flex items-start gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.1 }}>
                    <span className="text-accent mt-1">✓</span>
                    {tag}
                  </motion.div>
                ))}
              </div>
            )}

            {product.options.map((option) => (
              <div key={option.id} className="space-y-4 pb-6 border-b border-border">
                <label className="block text-sm font-semibold uppercase tracking-widest">{option.name}</label>
                {option.name.toLowerCase() === 'color' ? (
                  <div className="flex gap-4 flex-wrap">
                    {option.values.map((value) => (
                      <motion.button
                        key={value}
                        onClick={() => updateOption(option.name, value)}
                        className={`relative p-1 rounded-full border-2 transition-all ${selectedOptions[option.name] === value ? 'border-foreground' : 'border-border'}`}
                        whileHover={{ scale: 1.1 }}
                      >
                        <div className="w-12 h-12 rounded-full border border-foreground/20" style={{ backgroundColor: getColorHex(value) }} />
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap">{value}</span>
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-5 gap-3">
                    {option.values.map((value) => (
                      <motion.button
                        key={value}
                        onClick={() => updateOption(option.name, value)}
                        className={`py-3 rounded-sm font-medium text-sm transition-all ${selectedOptions[option.name] === value ? 'bg-foreground text-background' : 'border border-foreground/30 hover:border-foreground'}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {value}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:bg-muted transition-colors">−</button>
                  <span className="px-6 py-2 font-light">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-muted transition-colors">+</button>
                </div>
                <motion.button
                  className="flex-1 py-4 bg-foreground text-background rounded-sm font-semibold tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={!selectedVariant?.availableForSale || isLoading}
                >
                  {selectedVariant?.availableForSale ? 'Add to Cart' : 'Sold Out'}
                </motion.button>
                <motion.button
                  className="p-4 border border-border rounded-sm hover:bg-muted transition-colors"
                  whileHover={{ scale: 1.05 }}
                  onClick={() => wishlist.toggle(product.handle)}
                >
                  <Heart size={20} className={wishlist.isWishlisted(product.handle) ? 'fill-red-500 text-red-500' : ''} />
                </motion.button>
              </div>

              <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 p-4 backdrop-blur md:hidden">
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedVariant?.availableForSale || isLoading}
                  className="w-full bg-foreground py-4 text-sm font-semibold tracking-wide text-background disabled:opacity-50"
                >
                  {selectedVariant?.availableForSale ? `Add to Cart - ${price}` : 'Sold Out'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center space-y-2">
                  <Truck size={20} className="mx-auto text-foreground/70" />
                  <p className="text-xs font-light">Shopify Shipping</p>
                </div>
                <div className="text-center space-y-2">
                  <RotateCcw size={20} className="mx-auto text-foreground/70" />
                  <p className="text-xs font-light">Store Returns</p>
                </div>
                <div className="text-center space-y-2">
                  <Shield size={20} className="mx-auto text-foreground/70" />
                  <p className="text-xs font-light">Secure Checkout</p>
                </div>
              </div>
            </div>

            <motion.button className="flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-colors pt-4" whileHover={{ x: 4 }}>
              <Share2 size={16} />
              Share this product
            </motion.button>
          </motion.div>
        </div>

        <motion.section className="space-y-4 mb-24" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          {details.map((item, index) => (
            <motion.div key={item.title} className="border border-border" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
              <button onClick={() => setExpandedAccordion(expandedAccordion === item.title ? null : item.title)} className="w-full flex items-center justify-between p-6 hover:bg-muted transition-colors">
                <h3 className="text-sm font-semibold uppercase tracking-widest">{item.title}</h3>
                <motion.div animate={{ rotate: expandedAccordion === item.title ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown size={20} />
                </motion.div>
              </button>
              {expandedAccordion === item.title && (
                <motion.div className="px-6 pb-6 border-t border-border" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }}>
                  <p className="text-foreground/70 font-light leading-relaxed whitespace-pre-line">{item.content}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.section>

        {relatedProducts.length > 0 && (
          <motion.section className="mb-24" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-serif font-light text-foreground mb-12">Complete the Look</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {relatedProducts.slice(0, 3).map((relatedProduct, index) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} compact />
              ))}
            </div>
          </motion.section>
        )}
      </div>

      <Footer />
    </main>
  )
}
