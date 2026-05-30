'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { X, Plus, Minus, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useCart } from '@/components/shopify/CartProvider'
import { formatMoney } from '@/lib/shopify/utils'

export default function CartPage() {
  const { cart, updateQuantity, removeLine, checkout, isLoading } = useCart()
  const cartItems = cart?.lines ?? []

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="py-24 pt-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16">
            <span className="text-xs uppercase tracking-widest text-accent mb-4 block">Shopping Cart</span>
            <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground">Your Selections</h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {cartItems.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                  <p className="text-lg text-foreground/60 mb-6">Your cart is empty</p>
                  <Link href="/collections">
                    <button className="inline-flex items-center gap-2 px-8 py-3 bg-foreground text-background rounded-sm font-medium">
                      Continue Shopping <ArrowRight size={16} />
                    </button>
                  </Link>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item, index) => {
                    const image = item.merchandise.image ?? item.merchandise.product.featuredImage

                    return (
                      <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="flex gap-6 pb-6 border-b border-border">
                        <div className="w-32 h-40 flex-shrink-0 overflow-hidden rounded-sm bg-secondary">
                          {image && <img src={image.url} alt={image.altText ?? item.merchandise.product.title} className="w-full h-full object-cover" />}
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <Link href={`/products/${item.merchandise.product.handle}`}>
                              <h3 className="text-lg font-medium text-foreground hover:text-accent transition-colors mb-2">
                                {item.merchandise.product.title}
                              </h3>
                            </Link>
                            <div className="text-sm text-foreground/60 space-y-1">
                              {item.merchandise.selectedOptions.map((option) => (
                                <p key={option.name}>{option.name}: <span className="font-medium">{option.value}</span></p>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="flex items-center border border-border rounded-sm">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-secondary transition-colors" disabled={isLoading}>
                                <Minus size={14} />
                              </button>
                              <span className="px-4 text-sm font-medium">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-secondary transition-colors" disabled={isLoading}>
                                <Plus size={14} />
                              </button>
                            </div>
                            <p className="text-lg font-medium">{formatMoney(item.cost.totalAmount)}</p>
                          </div>
                        </div>

                        <button onClick={() => removeLine(item.id)} className="p-2 text-foreground/60 hover:text-foreground transition-colors" disabled={isLoading}>
                          <X size={20} />
                        </button>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-1">
              <div className="bg-secondary rounded-lg p-8 sticky top-32">
                <h2 className="text-2xl font-serif font-light text-foreground mb-8">Order Summary</h2>

                <div className="space-y-4 mb-8 pb-8 border-b border-border">
                  <div className="flex justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span>{formatMoney(cart?.cost.subtotalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Tax</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                  <span className="text-lg font-medium">Estimated Total</span>
                  <span className="text-2xl font-serif">{formatMoney(cart?.cost.totalAmount)}</span>
                </div>

                {cartItems.length > 0 && (
                  <div className="space-y-3">
                    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={checkout} className="w-full bg-foreground text-background py-4 rounded-sm font-medium tracking-wide hover:opacity-90 transition-opacity">
                      Proceed to Shopify Checkout
                    </motion.button>
                    <Link href="/collections" className="block">
                      <button className="w-full border-2 border-foreground text-foreground py-4 rounded-sm font-medium tracking-wide hover:bg-foreground hover:text-background transition-all">
                        Continue Shopping
                      </button>
                    </Link>
                  </div>
                )}

                <div className="mt-8 pt-8 border-t border-border space-y-3 text-xs text-foreground/60 text-center">
                  <p>✓ Shopify secure checkout</p>
                  <p>✓ Shipping and taxes calculated by Shopify</p>
                  <p>✓ Premium packaging included</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
