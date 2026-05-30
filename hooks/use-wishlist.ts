'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'zoomie-wishlist'

export function useWishlist() {
  const [items, setItems] = useState<string[]>([])

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored) setItems(JSON.parse(stored) as string[])
  }, [])

  const persist = (nextItems: string[]) => {
    setItems(nextItems)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems))
  }

  const toggle = (handle: string) => {
    persist(items.includes(handle) ? items.filter((item) => item !== handle) : [...items, handle])
  }

  return {
    items,
    isWishlisted: (handle: string) => items.includes(handle),
    toggle,
  }
}
