'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useCart } from '@/components/shopify/CartProvider'

export default function CheckoutPage() {
  const { cart, checkout } = useCart()

  useEffect(() => {
    if (cart?.checkoutUrl) checkout()
  }, [cart?.checkoutUrl, checkout])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="py-24 pt-32 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <Link href="/cart" className="inline-flex items-center gap-2 text-accent hover:opacity-70">
              <ArrowLeft size={16} /> Back to Cart
            </Link>
            <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground">Shopify Checkout</h1>
            <p className="text-foreground/70 font-light leading-relaxed">
              Checkout is securely handled by Shopify. You will be redirected once your cart is ready.
            </p>
            <button
              onClick={checkout}
              disabled={!cart?.checkoutUrl}
              className="px-10 py-4 bg-foreground text-background rounded-sm font-medium tracking-wide disabled:opacity-50"
            >
              Continue to Shopify Checkout
            </button>
          </motion.div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
