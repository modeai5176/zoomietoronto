'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, ShoppingCart, X } from 'lucide-react'
import { motion } from 'framer-motion'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  addCartLinesMutation,
  createCartMutation,
  getCartQuery,
  removeCartLinesMutation,
  updateCartLinesMutation,
} from '@/graphql/shopify'
import type { ShopifyCart } from '@/lib/shopify/types'
import { formatMoney } from '@/lib/shopify/utils'

const STORAGE_KEY = 'zoomie-shopify-cart-id'

type CartContextValue = {
  cart: ShopifyCart | null
  isOpen: boolean
  isLoading: boolean
  error: string | null
  totalQuantity: number
  openCart: () => void
  closeCart: () => void
  addToCart: (variantId: string, quantity?: number) => Promise<void>
  updateQuantity: (lineId: string, quantity: number) => Promise<void>
  removeLine: (lineId: string) => Promise<void>
  checkout: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

async function cartFetch<TData>(query: string, variables?: Record<string, unknown>): Promise<TData> {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN

  if (!domain || !token) {
    throw new Error('Shopify credentials are not configured.')
  }

  const response = await fetch(`https://${domain.replace(/^https?:\/\//, '')}/api/2026-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({ query, variables }),
  })

  const json = await response.json()
  if (json.errors?.length) throw new Error(json.errors.map((error: { message: string }) => error.message).join('\n'))
  return json.data as TData
}

function normalizeCart(cart: any): ShopifyCart | null {
  if (!cart) return null

  return {
    ...cart,
    lines: cart.lines.edges.map((edge: any) => edge.node),
  }
}

function userErrors(errors: Array<{ message: string }>) {
  if (errors.length) throw new Error(errors.map((error) => error.message).join('\n'))
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hydrateCart = useCallback(async () => {
    const cartId = window.localStorage.getItem(STORAGE_KEY)
    if (!cartId || !process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) return

    try {
      setIsLoading(true)
      const data = await cartFetch<{ cart: any }>(getCartQuery, { cartId })
      const nextCart = normalizeCart(data.cart)
      setCart(nextCart)
      if (!nextCart) window.localStorage.removeItem(STORAGE_KEY)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to load cart.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    hydrateCart()
  }, [hydrateCart])

  const addToCart = useCallback(async (variantId: string, quantity = 1) => {
    try {
      setIsLoading(true)
      setError(null)

      if (!cart?.id) {
        const data = await cartFetch<{ cartCreate: { cart: any; userErrors: Array<{ message: string }> } }>(
          createCartMutation,
          { lines: [{ merchandiseId: variantId, quantity }] },
        )
        userErrors(data.cartCreate.userErrors)
        const nextCart = normalizeCart(data.cartCreate.cart)
        setCart(nextCart)
        if (nextCart) window.localStorage.setItem(STORAGE_KEY, nextCart.id)
      } else {
        const data = await cartFetch<{ cartLinesAdd: { cart: any; userErrors: Array<{ message: string }> } }>(
          addCartLinesMutation,
          { cartId: cart.id, lines: [{ merchandiseId: variantId, quantity }] },
        )
        userErrors(data.cartLinesAdd.userErrors)
        setCart(normalizeCart(data.cartLinesAdd.cart))
      }

      setIsOpen(true)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to add item to cart.')
    } finally {
      setIsLoading(false)
    }
  }, [cart?.id])

  const removeLine = useCallback(async (lineId: string) => {
    if (!cart?.id) return

    try {
      setIsLoading(true)
      const data = await cartFetch<{ cartLinesRemove: { cart: any; userErrors: Array<{ message: string }> } }>(
        removeCartLinesMutation,
        { cartId: cart.id, lineIds: [lineId] },
      )
      userErrors(data.cartLinesRemove.userErrors)
      setCart(normalizeCart(data.cartLinesRemove.cart))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to remove item.')
    } finally {
      setIsLoading(false)
    }
  }, [cart?.id])

  const updateQuantity = useCallback(async (lineId: string, quantity: number) => {
    if (!cart?.id) return

    if (quantity <= 0) {
      await removeLine(lineId)
      return
    }

    try {
      setIsLoading(true)
      const data = await cartFetch<{ cartLinesUpdate: { cart: any; userErrors: Array<{ message: string }> } }>(
        updateCartLinesMutation,
        { cartId: cart.id, lines: [{ id: lineId, quantity }] },
      )
      userErrors(data.cartLinesUpdate.userErrors)
      setCart(normalizeCart(data.cartLinesUpdate.cart))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to update cart.')
    } finally {
      setIsLoading(false)
    }
  }, [cart?.id, removeLine])

  const checkout = useCallback(() => {
    if (cart?.checkoutUrl) window.location.href = cart.checkoutUrl
  }, [cart?.checkoutUrl])

  const value = useMemo<CartContextValue>(() => ({
    cart,
    isOpen,
    isLoading,
    error,
    totalQuantity: cart?.totalQuantity ?? 0,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addToCart,
    updateQuantity,
    removeLine,
    checkout,
  }), [addToCart, cart, checkout, error, isLoading, isOpen, removeLine, updateQuantity])

  return (
    <CartContext.Provider value={value}>
      {children}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="font-serif text-2xl font-light">Your Selections</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4">
            {error && <p className="mb-4 rounded-sm border border-destructive/30 p-3 text-sm text-destructive">{error}</p>}

            {!cart?.lines.length ? (
              <div className="flex h-full flex-col items-center justify-center py-20 text-center">
                <ShoppingCart className="mb-4 text-foreground/40" size={34} />
                <p className="mb-6 text-foreground/60">Your cart is empty</p>
                <Link href="/collections" onClick={() => setIsOpen(false)}>
                  <button className="bg-foreground px-8 py-3 text-sm font-medium tracking-wide text-background">
                    Continue Shopping
                  </button>
                </Link>
              </div>
            ) : (
              <div className="space-y-6 py-4">
                {cart.lines.map((line) => {
                  const image = line.merchandise.image ?? line.merchandise.product.featuredImage

                  return (
                    <div key={line.id} className="flex gap-4 border-b border-border pb-6">
                      <Link href={`/products/${line.merchandise.product.handle}`} onClick={() => setIsOpen(false)}>
                        <div className="relative h-28 w-24 overflow-hidden rounded-sm bg-secondary">
                          {image && <Image src={image.url} alt={image.altText ?? line.merchandise.product.title} className="h-full w-full object-cover" fill sizes="88px" />}
                        </div>
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <Link href={`/products/${line.merchandise.product.handle}`} onClick={() => setIsOpen(false)}>
                            <h3 className="text-sm font-medium hover:text-accent">{line.merchandise.product.title}</h3>
                          </Link>
                          <p className="mt-1 text-xs text-foreground/60">
                            {line.merchandise.selectedOptions.map((option) => `${option.name}: ${option.value}`).join(' / ')}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-border">
                            <button className="p-2" onClick={() => updateQuantity(line.id, line.quantity - 1)} disabled={isLoading}>
                              <Minus size={13} />
                            </button>
                            <span className="px-3 text-sm">{line.quantity}</span>
                            <button className="p-2" onClick={() => updateQuantity(line.id, line.quantity + 1)} disabled={isLoading}>
                              <Plus size={13} />
                            </button>
                          </div>
                          <p className="text-sm font-medium">{formatMoney(line.cost.totalAmount)}</p>
                        </div>
                      </div>
                      <button className="self-start text-foreground/50 hover:text-foreground" onClick={() => removeLine(line.id)} disabled={isLoading}>
                        <X size={18} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {Boolean(cart?.lines.length) && (
            <div className="border-t border-border p-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm uppercase tracking-widest text-foreground/60">Subtotal</span>
                <span className="font-serif text-2xl">{formatMoney(cart?.cost.subtotalAmount)}</span>
              </div>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={checkout}
                className="w-full bg-foreground py-4 text-sm font-medium tracking-wide text-background"
              >
                Checkout
              </motion.button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider.')
  return context
}
